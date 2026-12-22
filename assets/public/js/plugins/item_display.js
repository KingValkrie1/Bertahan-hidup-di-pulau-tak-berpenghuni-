/*:
 * @target MZ
 * @plugindesc アイテムメニューの表示とサウンド制御を変更するプラグイン
 * @author Custom Plugin
 *
 * @help
 * このプラグインは以下の機能を提供します：
 * 1. 使用不可アイテムの文字の濃さを通常表示に
 * 2. 使用不可アイテム選択時のブザー音を無効化
 */

(() => {
    // Window_ItemList の drawItemName をオーバーライド
    const _Window_ItemList_drawItemName = Window_ItemList.prototype.drawItemName;
    Window_ItemList.prototype.drawItemName = function(item, x, y, width) {
        if (item) {
            // アイテムの色を常に通常の濃さに設定
            this.resetTextColor();
            const iconY = y + (this.lineHeight() - ImageManager.iconHeight) / 2;
            const textMargin = ImageManager.iconWidth + 4;
            const itemWidth = Math.max(0, width - textMargin);
            
            // アイコンを描画
            this.drawIcon(item.iconIndex, x, iconY);
            // アイテム名を描画（常に通常の濃さで）
            this.drawText(item.name, x + textMargin, y, itemWidth);
        }
    };

    // Scene_Item に canUseItem 関数を追加
    Scene_Item.prototype.canUseItem = function() {
        // 常にfalseを返して使用不可に
        return false;
    };

    // Scene_Item の onItemOk をオーバーライド
    const _Scene_Item_onItemOk = Scene_Item.prototype.onItemOk;
    Scene_Item.prototype.onItemOk = function() {
        // アイテムウィンドウをそのまま有効化
        this._itemWindow.activate();
    };

    // Window_ItemList の isEnabled をオーバーライド
    Window_ItemList.prototype.isEnabled = function(item) {
        // 全てのアイテムを選択可能にする
        return true;
    };

    // Scene_Item の useItem をオーバーライド
    Scene_Item.prototype.useItem = function() {
        // アイテムの使用を常に無効化
        this._itemWindow.activate();
    };

    // Window_ItemList の playOkSound をオーバーライド
    Window_ItemList.prototype.playOkSound = function() {
        // 決定音を再生しない
        return;
    };

    // Window_ItemList の playCursorSound をオーバーライド
    Window_ItemList.prototype.playCursorSound = function() {
        // カーソル移動音は通常通り再生
        SoundManager.playCursor();
    };
})();