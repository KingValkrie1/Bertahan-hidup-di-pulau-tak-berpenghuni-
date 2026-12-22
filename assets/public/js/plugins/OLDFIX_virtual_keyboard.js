//=============================================================================
/*:
* @plugindesc virtual keyboard
*
* @param allowKeys
* @default ["q", "z", "x", "enter", "alt", "shift", "arrow"]
*
* @param allowArrowKeys
* @parent ---Proxies---
* @type boolean
* @on YES
* @off NO
* @desc Enable Arrow keys
* NO - false     YES - true
* @default true
*/
//=============================================================================

(function () {
    var params = PluginManager.parameters('OLDFIX_virtual_keyboard')
    var allowKeys = String(params['allowKeys']) || "[]"
    var allowArrowKeys = (String(params['allowArrowKeys']) || 'true') === 'true' ? true : false
    let allowKeysJson = JSON.parse(allowKeys)

    let buttons = {}
    let arrowButtons = {}
    let buttonsShow = false
    let arrowEnable = false
    const buttonsDiv = document.createElement('div')
    document.querySelector('body').appendChild(buttonsDiv)

    let patternKeys = {}
    patternKeys['w'] = { name: 'wButton', keyCode: 87, label: 'W' }
    patternKeys['q'] = { name: 'qButton', keyCode: 81, label: 'Q' }
    patternKeys['a'] = { name: 'aButton', keyCode: 32, label: 'A' }
    patternKeys['s'] = { name: 'sButton', keyCode: 83, label: 'S' }
    patternKeys['x'] = { name: 'xButton', keyCode: 88, label: 'X' }
    patternKeys['z'] = { name: 'zButton', keyCode: 90, label: 'Z' }
    patternKeys['d'] = { name: 'dButton', keyCode: 68, label: 'D' }
    patternKeys['c'] = { name: 'zButton', keyCode: 67, label: 'C' }
    patternKeys['space'] = { name: 'spaceButton', keyCode: 32, label: 'OK' }
    patternKeys['enter'] = { name: 'enterButton', keyCode: 13, label: 'OK' }
    patternKeys['shift'] = { name: 'shiftButton', keyCode: 16, label: 'shift' }
    patternKeys['ctrl'] = { name: 'ctrlButton', keyCode: 17, label: 'ctrl' }
    patternKeys['alt'] = { name: 'altButton', keyCode: 18, label: 'alt' }
    if (allowArrowKeys) {
        patternKeys['arrow'] = { name: 'arrowButton', keyCode: 'arrow', label: 'arrow' }
    }

    const aliasGameEventSetupPageSettings = Game_Event.prototype.setupPageSettings
    Game_Event.prototype.setupPageSettings = function () {
        aliasGameEventSetupPageSettings.call(this)

        createButton('openButton', 'top', 'right', 20, 50, 50, 34, 'open', '><', true)

        let keys = []
        for (let item of allowKeysJson) {
            if (patternKeys[item]) {
                keys.push(patternKeys[item])
            }
        }
        
        if (keys.length > 5) {
            for (let i = 0; i < keys.length; i++) {
                let item = keys[i]
                if (i % 2 == 0) {
                    createButton(item.name, 'top', 'right', 20 + 60, 100 + ((i/2) * 50), 50, 34, item.keyCode, item.label)
                }
                else {
                    createButton(item.name, 'top', 'right', 20, 100 + ((i/2) * 50), 50, 34, item.keyCode, item.label)
                }                
            }
        }
        else {
            for (let i = 0; i < keys.length; i++) {
                let item = keys[i]
                createButton(item.name, 'top', 'right', 20, 100 + (i * 50), 50, 34, item.keyCode, item.label)
            }
        }

        if (allowArrowKeys) {
            let arrowStartX = 100
            let arrowStartY = 50
            let arrowW = 65
            let arrowH = 65
            arrowButtons['leftButton'] = createButton('leftButton', 'bottom', 'left', arrowStartX + 0, arrowStartY + 0, arrowW, arrowH, 37, '<')
            arrowButtons['downButton'] = createButton('downButton', 'bottom', 'left', arrowStartX + 80, arrowStartY + 0, arrowW, arrowH, 40, '_')
            arrowButtons['upButton'] = createButton('upButton', 'bottom', 'left', arrowStartX + 80, arrowStartY + 70, arrowW, arrowH, 38, '^')
            arrowButtons['rightButton'] = createButton('rightButton', 'bottom', 'left', arrowStartX + 80 * 2, arrowStartY + 0, arrowW, arrowH, 39, '>')
        }

        document.addEventListener('mouseup', function (e) {
            for (let key in buttons) {
                buttons[key].actionUp(e)
            }
        })

        if (!buttonsShow) {
            hideAllButtons()
        }
    }

    function toggleEnableArrowButtons(e) {
        e.preventDefault()
        e.stopPropagation()
        if (!arrowEnable) {
            arrowEnable = true
            for (let key in arrowButtons) {
                showButton(key)
            }
        }
        else {
            arrowEnable = false
            for (let key in arrowButtons) {
                hideButton(key)
            }
        }
    }

    function hideArrowButton() {
        for (let key in arrowButtons) {
            hideButton(key)
        }
    }

    function showArrowButton() {
        for (let key in arrowButtons) {
            showButton(key)
        }
    }

    function createActionKeyDown(keyCode) {
        return function (e) {
            var key = keyCode
            e.preventDefault()
            e.stopPropagation()
            e.keyCode = key
            Input._onKeyDown(e)
            // setTimeout(function () {
            //     Input._onKeyUp(e)
            // }, 100)
        }
    }

    function createActionKeyUp(keyCode) {
        return function (e) {
            var key = keyCode
            e.preventDefault()
            e.stopPropagation()
            e.keyCode = key
            Input._onKeyUp(e)
        }
    }

    function hideAllButtons() {
        for (let key in buttons) {
            hideButton(key)
        }
    }

    function showButtons(e) {
        e.preventDefault()
        e.stopPropagation()
        if (!buttonsShow) {
            for (let key in buttons) {
                showButton(key)
            }
            buttonsShow = true
        }
        else {
            for (let key in buttons) {
                hideButton(key)
            }
            buttonsShow = false
        }

        if (!arrowEnable) {
            hideArrowButton()
        }
        else {
            showArrowButton()
        }
    }

    function createButton(name, fromY, fromX, x, y, width, height, keyCode, label, notHide) {
        if (!buttons[name]) {
            // darkslateblue
            // #145200
            let template = `
                <div class="${name}" style='
                        width: ${width}px; height: ${height}px; ${fromX}: ${x}px; ${fromY}: ${y}px;
                        position: absolute; margin-top: auto; margin-bottom: auto; border: 2px solid white;
                        border-radius: 12px; z-index: 501; display: flex; align-items: center;
                        justify-content: center; background: #145200; opacity: 0.5;
                    '>
                    <div class="${name}__text" style='padding: 6px 10px; font-size: 19px; font-family: Arial; color: white;'>
                        ${label}
                    </div>
                </div>
            `

            const div = document.createElement('div')
            div.innerHTML = template
            buttonsDiv.appendChild(div)

            let actionDown = createActionKeyDown(keyCode)
            let actionUp = createActionKeyUp(keyCode)

            if (keyCode === 'open') {
                actionDown = showButtons
                actionUp = function (e) { }
            }
            else if (keyCode === 'arrow') {
                actionDown = toggleEnableArrowButtons
                actionUp = function (e) { }
            }

            div.addEventListener('mousedown', actionDown)
            div.addEventListener('touchstart', actionDown)

            div.addEventListener('mouseup', actionUp)
            div.addEventListener('touchend', actionUp)

            buttons[name] = {}
            buttons[name].div = div
            buttons[name].actionDown = actionDown
            buttons[name].actionUp = actionUp
            buttons[name].notHide = notHide
        }
    }

    function showButton(name) {
        if (buttons[name]) {
            buttons[name].div.style.display = 'block'
        }
    }

    function hideButton(name) {
        if (buttons[name] && !buttons[name].notHide) {
            buttons[name].div.style.display = 'none'
        }
    }
})()
