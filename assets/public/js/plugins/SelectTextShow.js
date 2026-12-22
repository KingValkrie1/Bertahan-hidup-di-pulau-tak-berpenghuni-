/*:
 * @target MZ
 * @plugindesc 自作プラグイン（値入力と選択で変数代入＆コモンイベント実行）
 * @help 指定の変数に値を代入し、指定のコモンイベントを実行します。
 * 
 * @param variableIdInput
 * @text 難易度設定用の変数ID
 * @desc プラグインコマンドで入力する難易度を代入する変数ID
 * @type variable
 *
 * @param variableIdSelect1
 * @text 選択肢インデックスの変数ID
 * @desc 選択肢インデックスの変数ID
 * @type variable
 *
 * @param variableIdSelect2
 * @text 対応する能力値を設定する変数ID
 * @desc 対応する能力値を設定する変数ID
 * @type variable
 *
 * @param variableIdSelect3
 * @text 対応するスキルを設定する変数ID
 * @desc 対応するスキルを設定する変数ID
 * @type variable
 *
 * @param commonEventId
 * @text 実行するコモンイベントID
 * @desc 代入後に実行するコモンイベントID
 * @type common_event
 *
 * @command setValuesAndRun
 * @text 選択肢に難易度などを関連付け
 * @desc 選択肢に難易度や対応する能力値などを設定して選択肢に対応付けする
 *
 * @arg inputValue
 * @text 難易度
 * @desc 難易度の値
 * @type number
 *
 * @arg selectOption1
 * @text 関連付けする選択肢のインデックス
 * @desc 関連付けする選択肢のインデックスを設定
 * @type select
 * @option 1番目の選択肢
 * @value 1
 * @option 2番目の選択肢
 * @value 2
 * @option 3番目の選択肢
 * @value 3
 * @option 4番目の選択肢
 * @value 4
 * @option 5番目の選択肢
 * @value 5
 * @option 6番目の選択肢
 * @value 6
 *
 * @arg selectOption2
 * @text 対応する能力値の設定
 * @desc 対応する能力値の設定
 * @type select
 * @option 無し
 * @value 0
 * @option VIT（生命）
 * @value 1
 * @option MND（精神）
 * @value 2
 * @option STR（筋力）
 * @value 3
 * @option INT（知力）
 * @value 4
 * @option TEC（技術）
 * @value 5
 * @option LUK（幸運）
 * @value 6
 *
 * @arg selectOption3
 * @text 対応するスキルの設定
 * @desc 対応するスキルの設定
 * @type select
 * @option 無し
 * @value 0
 * @option 釣り名人
 * @value 1
 * @option 木こり達人
 * @value 2
 * @option 罠師の極意
 * @value 3
 * @option 漂着の恵み
 * @value 4
 * @option 収集センス
 * @value 5
 * @option 探索の嗅覚
 * @value 6
 * @option 効率クラフト
 * @value 7
 * @option 成長促進
 * @value 8
 * @option 気配り上手
 * @value 9
 * @option 省エネ体質
 * @value 10
 * @option 料理上手
 * @value 11
 * @option 忍びの心得
 * @value 12
 * 
 */

(() => {
    "use strict";

    const pluginName = "SelectTextShow";

    PluginManager.registerCommand(pluginName, "setValuesAndRun", function (args) {
        const variableIdInput = Number(PluginManager.parameters(pluginName)['variableIdInput']);
        const variableIdSelect1 = Number(PluginManager.parameters(pluginName)['variableIdSelect1']);
        const variableIdSelect2 = Number(PluginManager.parameters(pluginName)['variableIdSelect2']);
        const variableIdSelect3 = Number(PluginManager.parameters(pluginName)['variableIdSelect3']);
        const commonEventId = Number(PluginManager.parameters(pluginName)['commonEventId']);

        // 引数から値を取得
        const inputValue = Number(args.inputValue);
        const selectOption1 = Number(args.selectOption1);
        const selectOption2 = Number(args.selectOption2);
        const selectOption3 = Number(args.selectOption3);

        // 変数に値を代入
        $gameVariables.setValue(variableIdInput, inputValue);
        $gameVariables.setValue(variableIdSelect1, selectOption1);
        $gameVariables.setValue(variableIdSelect2, selectOption2);
        $gameVariables.setValue(variableIdSelect3, selectOption3);

        // コモンイベントの実行
        if (commonEventId > 0) {
            const commonEvent = $dataCommonEvents[commonEventId];
            if (commonEvent) {
                this.setupChild($dataCommonEvents[commonEventId].list, 0)
            }
        }
    });
})();
