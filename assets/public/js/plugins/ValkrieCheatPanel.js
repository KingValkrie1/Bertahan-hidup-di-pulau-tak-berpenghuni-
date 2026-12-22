/*:
 * @target MZ
 * @plugindesc Panel Valkrie untuk penambahan sumber daya dan pemulihan kondisi.
 * @author Valkrie
 *
 * @help
 * Tombol panel dapat digeser di peta. Tiap aksi menambah paling banyak 10.
 * Pilihan tetap aktif setelah aksi selesai; tombol kembali juga menerima cancel.
 * Nilai makanan segar memakai kelompok umur game (variabel 44, 52-55), dan
 * jumlah total makanan (variabel 48) dihitung ulang setelah perubahan.
 *
 * Build data yang diperiksa: RPG Maker MZ project 1.1.1, System.json dan
 * CommonEvents.json dari aset repo pada 2026-12-22. Material dasar diambil dari
 * Items.json, kategori ID 2-19; dataItems yang kosong dilewati. Ini bukan verifikasi APK.
 */
(function() {
    "use strict";

    const MAX_RESOURCE = 999;
    const ADD_AMOUNT = 10;
    const FRESH_BUCKET_IDS = [44, 52, 53, 54, 55];
    const MATERIAL_ITEM_IDS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19];

    function safeInteger(value, minimum, maximum) {
        const number = Number(value);
        if (!Number.isFinite(number)) {
            return minimum;
        }
        return Math.max(minimum, Math.min(maximum, Math.floor(number)));
    }

    function addFreshFood(buckets, amount) {
        const values = FRESH_BUCKET_IDS.map(function(_, index) {
            const value = Array.isArray(buckets) ? buckets[index] : undefined;
            return safeInteger(value, 0, MAX_RESOURCE);
        });
        const total = values.reduce(function(sum, value) { return sum + value; }, 0);
        const added = Math.max(0, Math.min(safeInteger(amount, 0, MAX_RESOURCE), MAX_RESOURCE - total));
        values[values.length - 1] += added;
        return { buckets: values, current: Math.min(MAX_RESOURCE, total + added), added: added };
    }

    function addPreservedFood(value, amount) {
        const current = safeInteger(value, 0, MAX_RESOURCE);
        const added = Math.max(0, Math.min(safeInteger(amount, 0, MAX_RESOURCE), MAX_RESOURCE - current));
        return { value: current + added, added: added };
    }

    function increaseStat(value, maximum, amount) {
        const limit = safeInteger(maximum, 0, MAX_RESOURCE);
        const current = safeInteger(value, 0, limit);
        const next = Math.min(limit, current + safeInteger(amount, 0, MAX_RESOURCE));
        return { value: next, added: next - current };
    }

    function addMaterialItems(party, items, itemIds, amount) {
        if (!party || typeof party.numItems !== "function" ||
            typeof party.maxItems !== "function" || typeof party.gainItem !== "function") {
            return { changed: 0, full: 0, unavailable: true };
        }
        let changed = 0;
        let full = 0;
        for (const itemId of itemIds) {
            const item = Array.isArray(items) ? items[itemId] : null;
            if (!item) continue;
            const before = safeInteger(party.numItems(item), 0, MAX_RESOURCE);
            const capacity = safeInteger(party.maxItems(item), 0, MAX_RESOURCE);
            const addition = Math.min(safeInteger(amount, 0, MAX_RESOURCE), capacity - before);
            if (addition > 0) {
                party.gainItem(item, addition, false);
                changed += Math.max(0, safeInteger(party.numItems(item), 0, capacity) - before);
            } else {
                full++;
            }
        }
        return { changed: changed, full: full, unavailable: false };
    }

    function clampButtonPosition(x, y, buttonWidth, buttonHeight, screenWidth, screenHeight) {
        const maxX = Math.max(0, safeInteger(screenWidth, 0, 100000) - safeInteger(buttonWidth, 0, 100000));
        const maxY = Math.max(0, safeInteger(screenHeight, 0, 100000) - safeInteger(buttonHeight, 0, 100000));
        return {
            x: safeInteger(x, 0, maxX),
            y: safeInteger(y, 0, maxY)
        };
    }

    function runPanelAction(scene, action) {
        action();
        if (scene && scene._valkrieCommands && typeof scene._valkrieCommands.activate === "function") {
            scene._valkrieCommands.activate();
        }
    }

    function validGameState() {
        return typeof $gameVariables !== "undefined" && $gameVariables &&
            typeof $gameVariables.value === "function" &&
            typeof $gameVariables.setValue === "function" &&
            typeof $gameMessage !== "undefined" && $gameMessage &&
            !$gameMessage.isBusy();
    }

    function setStatus(scene, text) {
        if (scene && scene._valkrieStatus) {
            scene._valkrieStatus.contents.clear();
            scene._valkrieStatus.drawText(text, 0, 0, scene._valkrieStatus.innerWidth, "center");
        }
    }

    function addFresh(scene) {
        if (!validGameState()) return setStatus(scene, "Aksi ditahan: game sedang sibuk.");
        const buckets = FRESH_BUCKET_IDS.map(function(id) { return $gameVariables.value(id); });
        const result = addFreshFood(buckets, ADD_AMOUNT);
        result.buckets.forEach(function(value, index) { $gameVariables.setValue(FRESH_BUCKET_IDS[index], value); });
        const preserved = safeInteger($gameVariables.value(45), 0, MAX_RESOURCE);
        $gameVariables.setValue(43, result.current);
        $gameVariables.setValue(48, result.current + preserved);
        setStatus(scene, result.added ? "Makanan segar +" + result.added : "Stok makanan segar sudah penuh.");
    }

    function addPreserved(scene) {
        if (!validGameState()) return setStatus(scene, "Aksi ditahan: game sedang sibuk.");
        const result = addPreservedFood($gameVariables.value(45), ADD_AMOUNT);
        const fresh = safeInteger($gameVariables.value(43), 0, MAX_RESOURCE);
        $gameVariables.setValue(45, result.value);
        $gameVariables.setValue(48, fresh + result.value);
        setStatus(scene, result.added ? "Makanan awet +" + result.added : "Stok makanan awet sudah penuh.");
    }

    function restoreStat(scene, currentId, maximumId, label) {
        if (!validGameState()) return setStatus(scene, "Aksi ditahan: game sedang sibuk.");
        const result = increaseStat($gameVariables.value(currentId), $gameVariables.value(maximumId), ADD_AMOUNT);
        $gameVariables.setValue(currentId, result.value);
        setStatus(scene, result.added ? label + " +" + result.added : label + " sudah penuh.");
    }

    function addMaterials(scene) {
        if (typeof $gameParty === "undefined" || typeof $dataItems === "undefined") {
            return setStatus(scene, "Aksi ditahan: data inventaris belum siap.");
        }
        const result = addMaterialItems($gameParty, $dataItems, MATERIAL_ITEM_IDS, ADD_AMOUNT);
        if (result.unavailable) return setStatus(scene, "Aksi ditahan: inventaris belum siap.");
        setStatus(scene, result.changed ? "Bahan crafting +" + result.changed + " total" : "Semua bahan sudah penuh.");
    }

    if (typeof Sprite_Clickable === "undefined" || typeof Scene_Map === "undefined" ||
        typeof Scene_MenuBase === "undefined" || typeof Window_Command === "undefined") {
        if (typeof module !== "undefined" && module.exports) {
            module.exports = { addFreshFood, addPreservedFood, increaseStat, addMaterialItems, clampButtonPosition, runPanelAction };
        }
        return;
    }

    function Sprite_ValkrieButton() {
        this.initialize(...arguments);
    }

    Sprite_ValkrieButton.prototype = Object.create(Sprite_Clickable.prototype);
    Sprite_ValkrieButton.prototype.constructor = Sprite_ValkrieButton;
    Sprite_ValkrieButton.prototype.initialize = function() {
        Sprite_Clickable.prototype.initialize.call(this);
        this.bitmap = new Bitmap(136, 54);
        this._valkrieDragging = false;
        this._valkriePressX = 0;
        this._valkriePressY = 0;
        this._valkrieStartX = 0;
        this._valkrieStartY = 0;
        this.redraw();
    };
    Sprite_ValkrieButton.prototype.processTouch = function() {
        if (!this.isClickEnabled()) {
            this._pressed = false;
            this._valkrieDragging = false;
            return;
        }
        if (!this._pressed && TouchInput.isTriggered() && this.isBeingTouched()) {
            this._pressed = true;
            this._valkrieDragging = false;
            this._valkriePressX = TouchInput.x;
            this._valkriePressY = TouchInput.y;
            this._valkrieStartX = this.x;
            this._valkrieStartY = this.y;
        }
        if (!this._pressed) return;
        if (TouchInput.isPressed()) {
            const deltaX = TouchInput.x - this._valkriePressX;
            const deltaY = TouchInput.y - this._valkriePressY;
            if (Math.abs(deltaX) + Math.abs(deltaY) >= 8) {
                this._valkrieDragging = true;
            }
            if (this._valkrieDragging) {
                const position = clampButtonPosition(
                    this._valkrieStartX + deltaX,
                    this._valkrieStartY + deltaY,
                    this.width,
                    this.height,
                    Graphics.boxWidth,
                    Graphics.boxHeight
                );
                this.x = position.x;
                this.y = position.y;
            }
        } else if (TouchInput.isReleased()) {
            const wasDragging = this._valkrieDragging;
            const shouldClick = !wasDragging && this.isBeingTouched();
            this._pressed = false;
            this._valkrieDragging = false;
            if (wasDragging && typeof $gameSystem !== "undefined" && $gameSystem) {
                $gameSystem._valkrieButtonX = this.x;
                $gameSystem._valkrieButtonY = this.y;
            } else if (shouldClick) {
                this.onClick();
            }
        }
    };
    Sprite_ValkrieButton.prototype.redraw = function() {
        this.bitmap.clear();
        this.bitmap.fillRect(0, 0, 136, 54, "rgba(20, 24, 34, 0.94)");
        this.bitmap.fillRect(0, 0, 5, 54, "#e5b94e");
        this.bitmap.textColor = "#ffffff";
        this.bitmap.outlineColor = "rgba(0, 0, 0, 0.85)";
        this.bitmap.outlineWidth = 4;
        this.bitmap.fontSize = 24;
        this.bitmap.drawText("VALKRIE", 8, 0, 124, 54, "center");
    };
    Sprite_ValkrieButton.prototype.onClick = function() {
        if (!$gameMap.isEventRunning() && !$gameMessage.isBusy()) {
            SceneManager.push(Scene_ValkriePanel);
        }
    };

    function Window_ValkrieCommands(rect) {
        this.initialize(...arguments);
    }

    Window_ValkrieCommands.prototype = Object.create(Window_Command.prototype);
    Window_ValkrieCommands.prototype.constructor = Window_ValkrieCommands;
    Window_ValkrieCommands.prototype.makeCommandList = function() {
        this.addCommand("Makanan segar +10", "fresh");
        this.addCommand("Makanan awet +10", "preserved");
        this.addCommand("Pulihkan kondisi fisik +10", "physical");
        this.addCommand("Pulihkan kondisi mental +10", "mental");
        this.addCommand("Semua bahan crafting +10", "materials");
        this.addCommand("Kembali", "back");
    };

    function Scene_ValkriePanel() {
        this.initialize(...arguments);
    }

    Scene_ValkriePanel.prototype = Object.create(Scene_MenuBase.prototype);
    Scene_ValkriePanel.prototype.constructor = Scene_ValkriePanel;
    Scene_ValkriePanel.prototype.createBackground = function() {
        this._backgroundSprite = new Sprite(SceneManager.backgroundBitmap());
        this.addChild(this._backgroundSprite);
        const shade = new Sprite(new Bitmap(Graphics.width, Graphics.height));
        shade.bitmap.fillRect(0, 0, Graphics.width, Graphics.height, "rgba(8, 10, 16, 0.82)");
        this.addChild(shade);
    };
    Scene_ValkriePanel.prototype.createButtons = function() {};
    Scene_ValkriePanel.prototype.create = function() {
        Scene_MenuBase.prototype.create.call(this);
        const width = Math.min(560, Graphics.boxWidth - 24);
        const rowHeight = this.calcWindowHeight(1, true);
        const commandHeight = this.calcWindowHeight(6, true);
        const totalHeight = commandHeight + rowHeight * 2;
        const left = Math.floor((Graphics.boxWidth - width) / 2);
        const top = Math.max(4, Math.floor((Graphics.boxHeight - totalHeight) / 2));
        this._valkrieStatus = new Window_Base(new Rectangle(left, top, width, rowHeight * 2));
        this.addWindow(this._valkrieStatus);
        this._valkrieStatus.drawText("Valkrie", 0, 0, this._valkrieStatus.innerWidth, "center");
        this._valkrieStatus.drawText("Setiap tekan menambah atau memulihkan hingga 10.", 0, rowHeight, this._valkrieStatus.innerWidth, "center");
        this._valkrieCommands = new Window_ValkrieCommands(new Rectangle(left, top + rowHeight * 2, width, commandHeight));
        this._valkrieCommands.setHandler("fresh", function() {
            runPanelAction(this, addFresh.bind(null, this));
        }.bind(this));
        this._valkrieCommands.setHandler("preserved", function() {
            runPanelAction(this, addPreserved.bind(null, this));
        }.bind(this));
        this._valkrieCommands.setHandler("physical", function() {
            runPanelAction(this, restoreStat.bind(null, this, 16, 15, "Kondisi fisik"));
        }.bind(this));
        this._valkrieCommands.setHandler("mental", function() {
            runPanelAction(this, restoreStat.bind(null, this, 18, 17, "Kondisi mental"));
        }.bind(this));
        this._valkrieCommands.setHandler("materials", function() {
            runPanelAction(this, addMaterials.bind(null, this));
        }.bind(this));
        this._valkrieCommands.setHandler("back", this.popScene.bind(this));
        this._valkrieCommands.setHandler("cancel", this.popScene.bind(this));
        this.addWindow(this._valkrieCommands);
    };

    const _Scene_Map_createButtons = Scene_Map.prototype.createButtons;
    Scene_Map.prototype.createButtons = function() {
        _Scene_Map_createButtons.call(this);
        this._valkrieButton = new Sprite_ValkrieButton();
        const savedX = typeof $gameSystem !== "undefined" && $gameSystem ? $gameSystem._valkrieButtonX : NaN;
        const savedY = typeof $gameSystem !== "undefined" && $gameSystem ? $gameSystem._valkrieButtonY : NaN;
        const hasSavedPosition = Number.isFinite(Number(savedX)) && Number.isFinite(Number(savedY));
        const position = clampButtonPosition(
            hasSavedPosition ? savedX : Graphics.boxWidth - this._valkrieButton.width - 8,
            hasSavedPosition ? savedY : 8,
            this._valkrieButton.width,
            this._valkrieButton.height,
            Graphics.boxWidth,
            Graphics.boxHeight
        );
        this._valkrieButton.x = position.x;
        this._valkrieButton.y = position.y;
        this.addWindow(this._valkrieButton);
    };

    const _Scene_Map_isAnyButtonPressed = Scene_Map.prototype.isAnyButtonPressed;
    Scene_Map.prototype.isAnyButtonPressed = function() {
        return (_Scene_Map_isAnyButtonPressed && _Scene_Map_isAnyButtonPressed.call(this)) ||
            (this._valkrieButton && this._valkrieButton.isPressed());
    };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = { addFreshFood, addPreservedFood, increaseStat, addMaterialItems, clampButtonPosition, runPanelAction };
    }
})();
