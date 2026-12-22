/*:
 * @target MZ
 * @plugindesc タイトル画面の項目数を3から4に増やすプラグイン
 * @author 
 * @help
 * このプラグインは、RPGツクールMZのタイトル画面で表示される項目数を
 * 3から4に増やすためのものです。回想モードなどのプラグインを使用した際に
 * オプション項目が隠れてしまう問題を解決します。
 * 
 * このプラグインを有効化することで、タイトル画面に4つの項目を表示することができます。
 * 
 */

(function() {
    // プラグインパラメータの取得
    const parameters = PluginManager.parameters('YourPluginName');

    // 既存のmaxItems関数をオーバーライドして、項目数を4に設定
    const _Window_TitleCommand_maxItems = Window_TitleCommand.prototype.maxItems;
    Window_TitleCommand.prototype.maxItems = function() {
        return 4; // 項目数を4つに増やす
    };

    // 項目の表示数を変更する
    const _Window_TitleCommand_windowHeight = Window_TitleCommand.prototype.windowHeight;
    Window_TitleCommand.prototype.windowHeight = function() {
        return this.fittingHeight(4); // 4つの項目を表示する高さに設定
    };

    // 項目の高さを変更する
    const _Window_TitleCommand_itemHeight = Window_TitleCommand.prototype.itemHeight;
    Window_TitleCommand.prototype.itemHeight = function() {
        return Math.floor(this.height / 4.6); // 高さを4で割って、項目の高さを調整
    };
})();
