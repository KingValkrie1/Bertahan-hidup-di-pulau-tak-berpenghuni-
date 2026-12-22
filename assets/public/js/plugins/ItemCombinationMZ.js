//=============================================================================
// ItemCombinationMZ.js
//=============================================================================
// This plugin is MZ version of ItemCombination.js the RMMV plugin.
// [Update History]
// 2023/Dec/24 Ver1.0.0 First Release
// 2023/Dec/27 Ver1.1.0 Add Plugin Command to Open Scene Directly from Map.
// 2024/Mar/XX Ver1.2.0 Add Bulk Crafting Feature (Modification by User Request)

/*:
 * @target MZ
 * @plugindesc [Ver1.2.0]Creates an item combination system with bulk crafting.
 * @author Sasuke KANNAZUKI, Jeremy Cannady, Modified for bulk crafting
 *
 * @param doesAddMenuCommand
 * @text Can Call From Menu Command?
 * @desc Select "No" If It Calls The Scene from Map Directly and It Needs To Hide Command from Menu.
 * @type boolean
 * @on Yes
 * @off No
 * @default true
 *
 * @param dummy4text
 * @text [Text Settings]
 * @desc
 *
 * @param commandName
 * @parent dummy4text
 * @text Command Name
 * @desc Name That Displays At Main Menu
 * @type string
 * @default Combine
 *
 * @param requiredItemText
 * @parent dummy4text
 * @text Required Ingredients
 * @desc The Text That Means "Required Ingredients".
 * @type string
 * @default Required Ingredients :
 *
 * @param combineText
 * @parent dummy4text
 * @text Text of Combine
 * @desc Text That Displays On The Button At Combination Menu
 * @type string
 * @default Combine
 *
 * @param failureText
 * @parent dummy4text
 * @text Text of Failure Item
 * @desc The string that means "item obtains when combine is failure". Set empty not to display item.
 * @type string
 * @default Item Gets When Failure :
 *
 * @param requiredToolText
 * @parent dummy4text
 * @text 必要道具テキスト
 * @desc 必要道具表示用テキスト
 * @type string
 * @default Alat yg dibutuhkan :
 * 
 * @param possessionPrefixText 
 * @parent dummy4text
 * @text 完成品所持数接頭辞
 * @desc 完成品の詳細表示時に使用する「所持数：」にあたる文字列です。
 * @type string
 * @default 所持数:
 * 
 * @param trackedPossessionSuffixStart // これは残す
 * @parent dummy4text
 * @text 所持数表示囲み文字(開始)
 * @desc 所持数表示を囲む文字の開始部分。例:「（」
 * @type string
 * @default （
 *
 * @param trackedPossessionSuffixEnd // これは残す
 * @parent dummy4text
 * @text 所持数表示囲み文字(終了)
 * @desc 所持数表示を囲む文字の終了部分。例:「）」
 * @type string
 * @default ）
 * 
 * @param CloseCommonEvent
 * @text 閉じる時のコモンイベント
 * @desc 合成メニューを閉じたときに実行するコモンイベントを指定します。
 * @type common_event
 * @default 0
 * 
 * @param ItemType1Sound
 * @text タイプ1の合成成功音
 * @desc 通常アイテム(タイプ1)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Decision1
 *
 * @param ItemType1Volume
 * @text タイプ1の音量
 * @desc タイプ1の合成成功音の音量(0-100)
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ItemType2Sound
 * @text タイプ2の合成成功音
 * @desc 錬金アイテム(タイプ2)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Magic1
 *
 * @param ItemType2Volume
 * @text タイプ2の音量
 * @desc タイプ2の合成成功音の音量(0-100)
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ItemType3Sound
 * @text タイプ3の合成成功音
 * @desc 食料アイテム(タイプ3)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Heal1
 *
 * @param ItemType3Volume
 * @text タイプ3の音量
 * @desc タイプ3の合成成功音の音量(0-100)
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * 
 * @param ItemType4Sound
 * @text タイプ4の合成成功音
 * @desc 食料アイテム(タイプ3)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Heal1
 *
 * @param ItemType4Volume
 * @text タイプ4の音量
 * @desc タイプ4の合成成功音の音量(0-100)
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * 
 * @param DescriptionFontSize
 * @text 説明文の文字サイズ
 * @desc ヘルプウィンドウの文字サイズ（デフォルト: 28）
 * @type number
 * @min 12
 * @max 48
 * @default 24
 * 
 * @param emptyRecipeSwitch
 * @text レシピなしスイッチ
 * @desc レシピを1つも覚えていない場合にONになるスイッチ番号
 * @type switch
 * @default 0
 * 
 * @param resultItemIdVariableId
 * @text 合成アイテムID格納変数ID
 * @desc 合成に成功したアイテムのIDを格納する変数のIDを指定します。0の場合は格納しません。
 * @type variable
 * @default 0
 *
 * @param combineExecutionSwitch
 * @text 合成実行許可スイッチ
 * @desc このスイッチがONの時のみ「合成実行」ボタンが表示され、合成が可能になります。0を指定すると常に表示されます。
 * @type switch
 * @default 0
 *
 * @param bulkCraftPlusButtonText
 * @parent dummy4text
 * @text Bulk Craft Plus Button
 * @desc Text for the button to increase bulk craft amount.
 * @type string
 * @default [+]
 *
 * @param bulkCraftMinusButtonText
 * @parent dummy4text
 * @text Bulk Craft Minus Button
 * @desc Text for the button to decrease bulk craft amount.
 * @type string
 * @default [-]
 *
 * @param bulkCraftAmountText
 * @parent dummy4text
 * @text Bulk Craft Amount Label
 * @desc Label for the bulk craft amount display. e.g., "Amount: "
 * @type string
 * @default Amount: 
 * 
 * @param craftedAmountVariable
 * @text Crafted Amount Variable ID
 * @desc The ID of the game variable to store the amount of successfully crafted items. Set to 0 not to use.
 * @type variable
 * @default 0
 *
 * @command callMenu
 * @text Open Combination Scene
 * @desc Open Item Combination Scene Directly from Map
 *
 * @command learn
 * @text Learn Recipe
 * @desc Learn Recipe for Specified Items
 *
 * @arg itemIds
 * @text Target Items
 * @desc Items to Learn Its Recipe
 * @type item[]
 * @default []
 *
 * @command forget
 * @text Forget Recipe
 * @desc Forget Recipe for Specified Items
 *
 * @arg itemIds
 * @text Target Items
 * @desc Items To Forget Its Recipe
 * @type item[]
 * @default []
 *
 * @command changeChance
 * @text Change Success Rate
 * @desc Change Success Rate for Specified Items
 *
 * @arg itemIds
 * @text Target Items
 * @desc Items To Change Success Rate
 * @type item[]
 * @default []
 *
 * @arg chance
 * @text Success Rate
 * @desc set between 0 and 1. Set 1 to Success Always.
 * @type number
 * @decimals 2
 * @max 1.00
 * @min 0.00
 * @default 1.00
 *
 * @command setEnable
 * @text Enable To Combine?
 * @desc If It Sets False, It Becomes Disable to Item Combination.
 * @type boolean
 * @on Enable
 * @off Disable
 * @default true
 *
 * @arg isEnable
 * @text Validate?
 * @type boolean
 * @on Enable
 * @off Disable
 * @default true
 * 
 * @command closeCraftingMenu
 * @text 合成メニューを閉じる
 * @desc 合成メニューを強制的に閉じます。
 *
 * @help 
 * This plugin runs under RPG Maker MZ.
 *
 * [Summary]
 * This plugin adds Combine command to main menu.
 * At combine scene, you can do it.
 * It also supports bulk crafting.
 *
 * NOTE: The command is not added if party doesn't learn any recipies.
 *
 * [NoteTags]
 * Write down following setting in the note of object item:
 * <comboChance:0.95>      where 0.95 is 95%
 * <comboIngredient1:1,1>  where you require one item #1 
 * <comboIngredient2:2,3>	 where you require three of item #2
 * <comboFail:4>           If you fail you make item #4
 * <comboAmount:2>         (Optional) Create 2 items on success (default 1).
 * <allowBulkCraft:10>     (Optional) Allow crafting up to 10 items at once.
 *                           If not present, bulk crafting is disabled (max 1).
 * <comboTool1:ID,Amount>  (Optional) Requires specified tool item. Up to 3.
 * <ShowCraftedCount>      (Optional) Shows current possession count next to item name.
 *
 * Note: It can set comboIngredient tag at most 5 (comboIngredient5).
 *
 * [Plugin Commands]
 * NOTE: If comboChance Tag Is Not Written in Note, The Item Is Invalid.
 *
 * There's following 5 plugin commands:
 * - Call Item Combination Scene Directly from Map Scene (Since Ver1.1.0)
 * - Learn New Recipe
 *   Be Sure to Run This in Order to Validate Item Combination.
 * - Forget Recipe
 * - Change The Success Rate to Combine
 * - Toggle to Enable/Disable to Do the Item Combination.
 *
 * [Display Failure Item] (since Ver1.1.0)
 * It displays the item that when combination failed.
 * But it doesn't display when...
 * - it sets the parameter "Text of Failure Item" empty string.
 * - it doesn't describe comboFail tag on its note.
 * - comboChance is set >= 1. (i.e. Success Always)
 *
 * [Bulk Crafting] (since Ver1.2.0)
 * - If an item has `<allowBulkCraft:X>` tag, you can craft multiple items
 *   at once, up to X.
 * - In the item details window, [+] and [-] buttons will appear to change
 *   the crafting amount.
 * - Required ingredients and success/failure display will update dynamically.
 * - The "Combine" button text will show the current amount (e.g., "Combine (x3)").
 * - When crafting in bulk:
 *   - Ingredient consumption is multiplied by the craft amount.
 *   - Result item gain (from <comboAmount> or default 1) is multiplied
 *     by the craft amount.
 *   - Required tools are consumed only once per operation.
 *   - Success/failure is determined once for the entire batch.
 *
 * [License]
 * this plugin is released under MIT license.
 * http://opensource.org/licenses/mit-license.php
 */

/*:ja
 * @target MZ
 * @plugindesc [Ver1.2.0]アイテム合成システム（複数個合成対応）
 * @author 神無月サスケ, Jeremy Cannady, 複数個合成対応改造
 *
 * @param doesAddMenuCommand
 * @text メニューコマンドに表示？
 * @desc マップから直接呼び出す場合、メニューに表示しないことも出来ます。
 * @type boolean
 * @on 表示する
 * @off 表示しない
 * @default true
 *
 * @param dummy4text
 * @text [文字列設定]
 * @desc
 *
 * @param commandName
 * @parent dummy4text
 * @text コマンド名
 * @desc メインメニューで表示されるコマンド名です。
 * @type string
 * @default アイテム合成
 *
 * @param requiredItemText
 * @parent dummy4text
 * @text Bahan
 * @desc アイテム合成画面で表示される「必要素材」を意味する文字列です。
 * @type string
 * @default Bahan：
 *
 * @param combineText
 * @parent dummy4text
 * @text 合成実行
 * @desc 合成実行の項目に表示される文字列です。
 * @type string
 * @default 合成実行
 *
 * @param failureText
 * @parent dummy4text
 * @text 失敗時獲得アイテム
 * @desc 「失敗時に得られるアイテム」を意味する文字列です。空欄にするとアイテムも表示されません。
 * @type string
 * @default 失敗時獲得アイテム :
 * 
 * @param requiredToolText
 * @parent dummy4text
 * @text 必要道具テキスト
 * @desc 必要道具表示用テキスト
 * @type string
 * @default Alat yg dibutuhkan :
 * 
 * @param possessionPrefixText 
 * @parent dummy4text
 * @text 完成品所持数接頭辞
 * @desc 完成品の詳細表示時に使用する「所持数：」にあたる文字列です。
 * @type string
 * @default 所持数:
 * 
 * @param trackedPossessionSuffixStart 
 * @parent dummy4text
 * @text 所持数表示囲み文字(開始)
 * @desc 所持数表示を囲む文字の開始部分。例:「（」
 * @type string
 * @default （
 *
 * @param trackedPossessionSuffixEnd 
 * @parent dummy4text
 * @text 所持数表示囲み文字(終了)
 * @desc 所持数表示を囲む文字の終了部分。例:「）」
 * @type string
 * @default ）
 * 
 * @param CloseCommonEvent
 * @text 閉じる時のコモンイベント
 * @desc 合成メニューを閉じたときに実行するコモンイベントを指定します。
 * @type common_event
 * @default 0
 * 
 * @param ItemType1Sound
 * @text タイプ1の合成成功音
 * @desc 通常アイテム(タイプ1)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Decision1
 *
 * @param ItemType1Volume
 * @text タイプ1の音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ItemType2Sound
 * @text タイプ2の合成成功音
 * @desc 錬金アイテム(タイプ2)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Magic1
 *
 * @param ItemType2Volume
 * @text タイプ2の音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 * @param ItemType3Sound
 * @text タイプ3の合成成功音
 * @desc 食料アイテム(タイプ3)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Heal1
 *
 * @param ItemType3Volume
 * @text タイプ3の音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 * 
 * @param ItemType4Sound
 * @text タイプ4の合成成功音
 * @desc 食料アイテム(タイプ3)の合成成功時に再生する音です。
 * @type file
 * @dir audio/se
 * @default Heal1
 *
 * @param ItemType4Volume
 * @text タイプ4の音量
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *  
 * @param DescriptionFontSize
 * @text 説明文の文字サイズ
 * @desc ヘルプウィンドウの文字サイズ（デフォルト: 28）
 * @type number
 * @min 12
 * @max 48
 * @default 24
 * 
 * @param emptyRecipeSwitch
 * @text レシピなしスイッチ
 * @desc レシピを1つも覚えていない場合にONになるスイッチ番号
 * @type switch
 * @default 0
 * 
 * @param resultItemIdVariableId
 * @text 合成アイテムID格納変数ID
 * @desc 合成に成功したアイテムのIDを格納する変数のIDを指定します。0の場合は格納しません。
 * @type variable
 * @default 0
 * 
 * @param combineExecutionSwitch
 * @text 合成実行許可スイッチ
 * @desc このスイッチがONの時のみ「合成実行」ボタンが表示され、合成が可能になります。0を指定すると常に表示されます。
 * @type switch
 * @default 0
 * 
 * @param bulkCraftPlusButtonText
 * @parent dummy4text
 * @text 個数増やすボタン文字列
 * @desc 一括合成で個数を増やすボタンの表示文字列です。
 * @type string
 * @default [+]
 *
 * @param bulkCraftMinusButtonText
 * @parent dummy4text
 * @text 個数減らすボタン文字列
 * @desc 一括合成で個数を減らすボタンの表示文字列です。
 * @type string
 * @default [-]
 *
 * @param bulkCraftAmountText
 * @parent dummy4text
 * @text 合成予定個数ラベル
 * @desc 一括合成の合成予定個数表示のラベルです。例：「合成数：」
 * @type string
 * @default 合成数：
 * 
 * @param craftedAmountVariable
 * @text 一度に合成した個数を収納する変数
 * @desc 一度に合成した個数を収納する変数
 * @type variable
 * @default 0
 * 
 *
 * @command callMenu
 * @text メニューを開く
 * @desc マップから直接アイテム合成シーンをを呼び出します。
 *
 * @command learn
 * @text レシピ習得
 * @desc 指定したアイテムのレシピを習得します。
 *
 * @arg itemIds
 * @text 習得するアイテムレシピ
 * @desc 複数選択が可能です。
 * @type item[]
 * @default []
 *
 * @command forget
 * @text レシピ放棄
 * @desc 指定したアイテムのレシピを忘れ、以後使えなくします。
 *
 * @arg itemIds
 * @text 放棄するアイテムレシピ
 * @desc 複数選択が可能です。
 * @type item[]
 * @default []
 *
 * @command changeChance
 * @text 成功率変更
 * @desc 指定したアイテム(複数指定可)の成功率を一律に変更します。
 *
 * @arg itemIds
 * @text 対象アイテム
 * @desc 成功率を変更するアイテム
 * @type item[]
 * @default []
 *
 * @arg chance
 * @text 成功率
 * @desc 0.00～1.00の間で指定してください。1.00にすると常に成功します。
 * @type number
 * @decimals 2
 * @max 1.00
 * @min 0.00
 * @default 1.00
 *
 * @command setEnable
 * @text 合成を有効化？
 * @desc OFFにすると、次にONにするまでは、合成が出来なくなります。
 *
 * @arg isEnable
 * @text 許可？
 * @type boolean
 * @on 可能
 * @off 禁止
 * @default true
 * 
 * @command closeCraftingMenu
 * @text 合成メニューを閉じる
 * @desc 合成メニューを強制的に閉じます。
 *
 * @help 
 * このプラグインは、RPGツクールMZに対応しています。
 * このプラグインは、アイテム合成システムを導入します。
 * Ver1.2.0より、複数個同時合成に対応しました。
 *
 * ■概要
 * このプラグインは、アイテム合成コマンドをメニューに追加します。
 * アイテム合成シーンを呼び出すと、合成が可能になります。
 *
 * 注意：レシピをひとつも習得していない場合、コマンドは追加されません。
 *
 * ■レシピの設定
 * 合成後に完成するアイテムのメモで、以下の記述をしてください。
 * <comboChance:0.95>     成功確率。0.95 の場合 95% になります。
 * <comboIngredient1:1,1> 必要アイテムIDと個数。ID1のアイテムがひとつ必要に。
 * <comboIngredient2:2,3>	さらに必要なアイテム。ID2のアイテムが3個必要に。
 * <comboFail:4>          合成失敗時に生成されるアイテム。ここではID4になります。
 * <comboAmount:2>        (任意) 成功時にアイテムを2個生成します（デフォルトは1個）。
 * <allowBulkCraft:10>    (任意) 一度に最大10個まで合成可能にします。
 *                          このタグがない場合、一括合成はできません（最大1個）。
 * <comboTool1:ID,Amount> (任意) 指定した道具アイテムが必要になります。3つまで設定可能。
 * <ShowCraftedCount>     (任意) アイテム名の横に現在の所持数を表示します。
 *
 * 必要素材(comboIngredient)は最高5個(comboIngredient5)まで設定できます。
 *
 * ■複数個同時合成 (Ver1.2.0～)
 * - アイテムのメモ欄に `<allowBulkCraft:X>` タグがある場合、一度にX個まで
 *   まとめて合成できます。
 * - アイテム詳細ウィンドウに、合成予定個数を変更するための「＋」「－」ボタンが
 *   表示されます。
 * - 必要素材の表示や成否判定は動的に更新されます。
 * - 「合成実行」ボタンのテキストに現在の合成予定個数が表示されます
 *   (例: 「合成実行(x3)」)。
 * - まとめて合成する場合：
 *   - 素材の消費量は「基本消費量 × 合成予定個数」になります。
 *   - 完成品の生成量（<comboAmount>またはデフォルト1）は「基本生成量 × 合成予定個数」
 *     になります。
 *   - 必要な道具は、1回の操作につき1セット分のみ消費されます。
 *   - 合成の成功判定は、1回の操作に対して1度だけ行われます（全て成功するか、
 *     全て失敗するかのどちらか）。
 *
 * ■プラグインコマンド
 * 注意：メモに comboChance が設定されているアイテムのみ有効です。
 *
 * 以下のことが可能です。
 * ・マップから直接メニューを呼び出す (Ver1.1.0～)
 * ・特定のアイテムのレシピを習得
 *   これを有効なアイテムに対して行うことで、アイテム合成コマンドが現れます。
 * ・特定のアイテムのレシピを放棄
 * ・特定のアイテムの合成成功率の変更
 * ・合成が可能かどうかの切り替え
 *
 * ■失敗時生成アイテムの表示(Ver1.1.0～)
 * 合成失敗時に生成されるアイテムが表示されます。
 * ただし、以下の場合は表示されません。
 * - パラメータ「失敗時獲得アイテム」を空文字に設定した場合
 * - 失敗時生成アイテム(comboFail)未設定の時
 * - 成功確率(comboChance)が100％の時
 *
 * ■ライセンス表記
 * このプラグインは MIT ライセンスで配布されます。
 * ご自由にお使いください。
 * http://opensource.org/licenses/mit-license.php
 */

(() => {
  const pluginName = 'ItemCombinationMZ';
  //
  // process parameters
  //
  const parameters = PluginManager.parameters(pluginName);
  const commandName = parameters['commandName'] || "Combine";
  const requiredItemText = parameters['requiredItemText'] ||
    "Required Ingredients :";
  const combineText = parameters['combineText'] || "Combine";
  const failureText = parameters['failureText'] || "";
  const doesAddMenuCommand = eval(parameters['doesAddMenuCommand']);

  const CloseCommonEvent = Number(parameters['CloseCommonEvent'] || 0);
  const itemTypeSounds = {
      1: { name: parameters["ItemType1Sound"] || "Decision1", volume: Number(parameters["ItemType1Volume"] || 90), pitch: 100, pan: 0 },
      2: { name: parameters["ItemType2Sound"] || "Magic1", volume: Number(parameters["ItemType2Volume"] || 90), pitch: 100, pan: 0 },
      3: { name: parameters["ItemType3Sound"] || "Heal1", volume: Number(parameters["ItemType3Volume"] || 90), pitch: 100, pan: 0 },
      4: { name: parameters["ItemType4Sound"] || "Heal1", volume: Number(parameters["ItemType4Volume"] || 90), pitch: 100, pan: 0 }
  };

  const resultItemIdVariableId = Number(parameters['resultItemIdVariableId'] || 0);
  const defaultAmount = 1; // This is for <comboAmount> tag default

  const DescriptionFontSize = Number(parameters['DescriptionFontSize'] || 24);
  const emptyRecipeSwitch = Number(parameters['emptyRecipeSwitch'] || 0);

  // ★新規追加: 一括合成関連の定数
  const TAG_ALLOW_BULK_CRAFT = "allowBulkCraft";
  const DEFAULT_MAX_BULK_AMOUNT = 1;
  const bulkCraftPlusButtonText = parameters['bulkCraftPlusButtonText'] || "[+]";
  const bulkCraftMinusButtonText = parameters['bulkCraftMinusButtonText'] || "[-]";
  const bulkCraftAmountText = parameters['bulkCraftAmountText'] || "製作個数: ";
  const craftedAmountVariableId = Number(parameters['craftedAmountVariable'] || 0);


  const getComboAmount = item => {
    if (!item || !item.meta) {
        return defaultAmount;
    }
    const amountTag = item.meta.comboAmount;
    const amount = parseInt(amountTag);
    return !isNaN(amount) && amount > 0 ? amount : defaultAmount;
  };

  const getDisplayName = item => {
    if (!item) {
        return "不明なアイテム";
    }
    const amount = getComboAmount(item);
    const itemName = item.name || `Item ${item.id}`;
    return amount > 1 ? `${itemName} ×${amount}` : itemName;
  };

  const requiredToolText = parameters['requiredToolText'] || "Alat yg dibutuhkan :";
  const trackedPossessionPrefix = parameters['possessionPrefixText'] || "所持数:";
  const trackedPossessionSuffixStart = parameters['trackedPossessionSuffixStart'] || "（";
  const trackedPossessionSuffixEnd = parameters['trackedPossessionSuffixEnd'] || "）";
  const combineExecutionSwitch = Number(parameters['combineExecutionSwitch'] || 0);

    const getRequiredTools = function(item) {
    if (!item || !item.meta) {
        return [];
    }
    const tools = [];
    for (let i = 1; i <= 3; i++) {
        const tag = item.meta['comboTool' + i];
        if (tag) {
            const parts = tag.split(',');
            if (parts.length >= 1) {
                const idPart = parts[0].trim();
                const amountPart = parts.length > 1 ? parts[1].trim() : "1";
                const id = parseInt(idPart, 10);
                const amount = parseInt(amountPart, 10);
                if (!isNaN(id) && id > 0 && $dataItems[id] &&
                    !isNaN(amount) && amount > 0) {
                    tools.push({ id: id, required: amount });
                } else {
                    console.warn(`[ItemCombinationMZ] Warning in getRequiredTools: Invalid tool format or non-existent tool ID in tag "comboTool${i}: ${tag}" for item "${item.name}". Skipping tool.`);
                }
            }
        }
    }
    return tools;
};

  Game_Party.prototype._CombineMenuEnabled = true;
  Game_Party.prototype._craftingRecipes = {};
  Game_Party.prototype._craftingLearnedRecipes = [];

  PluginManager.registerCommand(pluginName, "callMenu", args => {
    if (isItemComboEnabled()) {
      SceneManager.push(Scene_CraftingMenu);
    } else {
      SoundManager.playBuzzer();
    }
  });

  PluginManager.registerCommand(pluginName, "learn", args => {
    const itemIdsToLearn = eval(args.itemIds);
    for (const itemId of itemIdsToLearn) {
      let item, name;
      if ((item = $dataItems[+itemId]) && (name = item.name)) {
        if (item.meta.comboChance) {
          $gameParty.learnRecipe(name);
        }
      }
    }
  });

  PluginManager.registerCommand(pluginName, "forget", args => {
    const itemIdsToForget = eval(args.itemIds);
    for (const itemId of itemIdsToForget) {
      let item, name;
      if ((item = $dataItems[+itemId]) && (name = item.name)) {
        $gameParty.forgetRecipe(name);
      }
    }
  });

  PluginManager.registerCommand(pluginName, "changeChance", args => {
    const itemIdsToSetChance = eval(args.itemIds);
    for (const itemId of itemIdsToSetChance) {
      let item, name;
      if ((item = $dataItems[+itemId]) && (name = item.name)) {
        $gameParty.changeItemComboChance(name, +args.chance);
      }
    }
  });

  PluginManager.registerCommand(pluginName, "setEnable", args => {
    $gameParty._CombineMenuEnabled = !!eval(args.isEnable);
  });

  PluginManager.registerCommand(pluginName, "closeCraftingMenu", () => {
    if (SceneManager._scene instanceof Scene_CraftingMenu) {
        SceneManager.pop(); 
    }
　　});

  Game_Party.prototype.learnRecipe = function(value) {
    if (this._craftingLearnedRecipes.indexOf(value) === -1) {
      this._craftingLearnedRecipes.push(value);
      this.updateEmptyRecipeSwitch();
    }
  };

  Game_Party.prototype.forgetRecipe = function(value) {
    const index = this._craftingLearnedRecipes.indexOf(value);
    if (this._craftingLearnedRecipes.indexOf(value) !== -1) {
      this._craftingLearnedRecipes.splice(index, 1);
      this.updateEmptyRecipeSwitch();
	  }
  };

  Game_Party.prototype.updateEmptyRecipeSwitch = function() {
    if (emptyRecipeSwitch > 0) {
      const isEmpty = this._craftingLearnedRecipes.length === 0;
      $gameSwitches.setValue(emptyRecipeSwitch, isEmpty);
    }
  };

  Game_Party.prototype.changeItemComboChance = function(recipeName, newChance) {
    if (!Game_Party.prototype._craftingRecipes[recipeName]) {
      console.error(
        `ItemCombinationMZ Error in changeItemComboChance: Recipe "${recipeName}" not found.`
      );
      return; 
    }
    const recipeDetails = Game_Party.prototype._craftingRecipes[recipeName];
    recipeDetails[1] = newChance;
  };

  const copyOfInitializeCombo = Game_Party.prototype.initialize;
  Game_Party.prototype.initialize = function() {
    copyOfInitializeCombo.call(this);
    if (!this._craftingLearnedRecipes) {
        this._craftingLearnedRecipes = [];
    }
    this.populateCraftingRecipes();
  };

  // ★修正: populateCraftingRecipes に <allowBulkCraft:X> の読み込みを追加
  Game_Party.prototype.populateCraftingRecipes = function() {
    const lengthOfItemList = $dataItems.length;
    for(let i = 1; i < lengthOfItemList; i++) {
      const item = $dataItems[i];
      if (!item) continue; 
  
      const ingredientArray = [];
      if (item.meta && item.meta.comboChance != null) {
        const itemId = Number(item.id); 
        const comboChance = Number(item.meta.comboChance);
        const comboFail = Number(item.meta.comboFail) || 0;
        
        // ★新規追加: allowBulkCraft タグの読み込み
        let maxBulk = DEFAULT_MAX_BULK_AMOUNT;
        if (item.meta[TAG_ALLOW_BULK_CRAFT]) {
            const parsedMaxBulk = parseInt(item.meta[TAG_ALLOW_BULK_CRAFT]);
            if (!isNaN(parsedMaxBulk) && parsedMaxBulk > 0) {
                maxBulk = parsedMaxBulk;
            } else {
                 console.warn(`[ItemCombinationMZ] Warning: Invalid ${TAG_ALLOW_BULK_CRAFT} value "${item.meta[TAG_ALLOW_BULK_CRAFT]}" for item ID ${itemId} (${item.name}). Using default ${DEFAULT_MAX_BULK_AMOUNT}.`);
            }
        }

        if (isNaN(itemId) || itemId <= 0) {
            console.error(`[ItemCombinationMZ] Error in populateCraftingRecipes: Invalid item ID found for item data at index ${i}. Skipping recipe.`);
            continue; 
        }
        if (isNaN(comboChance) || comboChance < 0 || comboChance > 1) { 
            console.warn(`[ItemCombinationMZ] Warning in populateCraftingRecipes: Invalid comboChance "${item.meta.comboChance}" for item ID ${itemId} (${item.name}). Skipping recipe.`);
            continue; 
        }
        if (isNaN(comboFail) || comboFail < 0) { 
            console.warn(`[ItemCombinationMZ] Warning in populateCraftingRecipes: Invalid comboFail "${item.meta.comboFail}" for item ID ${itemId} (${item.name}). Setting to 0.`);
            ingredientArray.push(itemId, comboChance, 0, maxBulk); // ★修正: maxBulk を追加
        } else {
            ingredientArray.push(itemId, comboChance, comboFail, maxBulk); // ★修正: maxBulk を追加
        }
      } else {
          continue; 
      }
  
      for (let j = 1; j <= 5; j++) {
        const noteTag = "comboIngredient" + j;
        if (item.meta && item.meta[noteTag] != null) {
          const tagValue = item.meta[noteTag];
          const ingredientParts = tagValue.split(",");
  
          if (ingredientParts.length === 2) { 
            const ingId = parseInt(ingredientParts[0], 10); 
            const ingAmount = parseInt(ingredientParts[1], 10);
  
            if (!isNaN(ingId) && ingId > 0 && !isNaN(ingAmount) && ingAmount > 0) {
              ingredientArray.push([ingId, ingAmount]);
            } else {
              console.warn(`[ItemCombinationMZ] Warning in populateCraftingRecipes: Invalid ingredient format "${tagValue}" in tag ${noteTag} for item ID ${item.id} (${item.name}). Skipping ingredient.`);
            }
          } else {
              console.warn(`[ItemCombinationMZ] Warning in populateCraftingRecipes: Invalid ingredient format (expected ID,Amount) "${tagValue}" in tag ${noteTag} for item ID ${item.id} (${item.name}). Skipping ingredient.`);
          }
        } else {
          break; 
        }
      }
      const name = item.name;
      if (name) {
        Game_Party.prototype._craftingRecipes[name] = ingredientArray;
      } else {
        console.warn(`[ItemCombinationMZ] Warning in populateCraftingRecipes: Item ID ${i} has comboChance but no name.`);
      }
    }
  };

  // ★修正: canCombine に craftAmount 引数を追加し、素材チェックを調整
  Game_Party.prototype.canCombine = function(recipeKeyName, craftAmount = 1) {
    if (!recipeKeyName || !this._craftingRecipes[recipeKeyName]) {
        return false;
    }

    const ingredientArray = this.ingredients(recipeKeyName);
    if (!ingredientArray) return false;

    let haveAllIngredients = 0;
    for (let i = 0; i < ingredientArray.length; i++) {
        const itemId = ingredientArray[i][0];
        const baseRequiredAmount = ingredientArray[i][1];
        const totalRequiredAmount = baseRequiredAmount * craftAmount; // ★修正: 合成予定個数で乗算

        const ingredientItem = $dataItems[itemId];
        if (!ingredientItem) {
            console.error(`[ItemCombinationMZ] Error in canCombine: Ingredient item data not found for ID ${itemId} in recipe "${recipeKeyName}". Cannot combine.`);
            return false;
        }
        if ($gameParty.numItems(ingredientItem) >= totalRequiredAmount) {
            haveAllIngredients++;
        }
    }
    const ingredientCheck = (haveAllIngredients === ingredientArray.length);
    if (!ingredientCheck) return false;

    const item = this.getRecipeItem(recipeKeyName);
    if (!item) return false;
    const requiredTools = getRequiredTools(item);
    if (!requiredTools) return false; 

    const toolCheck = requiredTools.every(tool => {
        const toolItem = $dataItems[tool.id];
        if (!toolItem) {
            console.error(`[ItemCombinationMZ] Error in canCombine: Required tool item data not found for ID ${tool.id} in recipe "${recipeKeyName}". Cannot combine.`);
            return false; 
        }
        // 道具は craftAmount に依らず、基本の要求数でチェック
        return $gameParty.numItems(toolItem) >= tool.required;
    });

    return toolCheck;
};

Game_Party.prototype.getRecipeItem = function(recipeKeyName) {
  if (!recipeKeyName) {
      console.error(`ItemCombinationMZ Error in getRecipeItem: recipeKeyName is invalid.`);
      return null;
  }
  const recipeDetails = this._craftingRecipes[recipeKeyName];
  if (!recipeDetails) {
    console.error(`ItemCombinationMZ Error in getRecipeItem: Recipe details not found for "${recipeKeyName}".`);
    return null; 
  }
  const itemId = recipeDetails[0];
  if (!$dataItems[itemId]) {
      console.error(`ItemCombinationMZ Error in getRecipeItem: Result item ID ${itemId} (from recipe "${recipeKeyName}") not found in $dataItems.`);
      return null; 
  }
  return $dataItems[itemId];
};

  // ★修正: ingredients の素材情報開始インデックスを調整
  Game_Party.prototype.ingredients = function(recipeKeyName) {
    if (!recipeKeyName) {
        console.error(`ItemCombinationMZ Error in ingredients: recipeKeyName is invalid.`);
        return [];
    }
    const recipeDetails = Game_Party.prototype._craftingRecipes[recipeKeyName];

    if (!recipeDetails) {
      console.error(`ItemCombinationMZ Error in ingredients: Recipe details not found for "${recipeKeyName}".`);
      return []; 
    }

    const ingredientsList = [];
    // recipeDetails のインデックス4以降が素材情報 (0:itemId, 1:chance, 2:failId, 3:maxBulk)
    for (let i = 4; i < recipeDetails.length; i++) { // ★修正: 3 から 4 に変更
      const ingredientData = recipeDetails[i];
      if (Array.isArray(ingredientData) && ingredientData.length >= 2) {
          const itemId = parseInt(ingredientData[0]); 
          const amount = parseInt(ingredientData[1]);
          if (!isNaN(itemId) && !isNaN(amount)) {
              ingredientsList.push([itemId, amount]);
          } else {
              console.warn(`ItemCombinationMZ Warning in ingredients: Invalid ingredient data format in recipe "${recipeKeyName}" at index ${i}. Data:`, ingredientData);
          }
      } else {
          console.warn(`ItemCombinationMZ Warning in ingredients: Unexpected ingredient data format in recipe "${recipeKeyName}" at index ${i}. Data:`, ingredientData);
      }
    }
    return ingredientsList;
  };

  Game_Party.prototype.canCombineAny = function() {
    if (this._craftingLearnedRecipes.length < 1) {
      return false;
    } else if (this._CombineMenuEnabled) {
      return true;
    } else {
      return false;
    }
  };

  const isItemComboEnabled = () => {
    if ($gameParty._craftingLearnedRecipes.length < 1) {
      return false;
    } else if ($gameParty._CombineMenuEnabled) {
      return true;
    } else {
      return false;
    }
  };

  const copyOfAddOrginalCommands =
    Window_MenuCommand.prototype.addOriginalCommands;
  Window_MenuCommand.prototype.addOriginalCommands = function() {
    copyOfAddOrginalCommands.call(this);
    if (doesAddMenuCommand && isItemComboEnabled()) {
      this.addCommand(commandName, 'itemCombinationCommand', true);
	  }
  };

  const copyOfCreateCommandWindow = Scene_Menu.prototype.createCommandWindow;
  Scene_Menu.prototype.createCommandWindow = function() {
    copyOfCreateCommandWindow.call(this);
    this._commandWindow.setHandler('itemCombinationCommand',
      this.commandCombinationMenu.bind(this)
    );
  };

  Scene_Menu.prototype.commandCombinationMenu = function() {
    SceneManager.push(Scene_CraftingMenu);
  };

  function craftingListWindow() {
    this.initialize.apply(this, arguments);
  }

  craftingListWindow.prototype = Object.create(Window_Command.prototype);
  craftingListWindow.prototype.constructor = craftingListWindow;

  craftingListWindow.prototype.initialize = function(rect) {
    Window_Command.prototype.initialize.call(this, rect);
    this.selectLast();
  };

  craftingListWindow.initCommandPosition = function() {
    this._lastCommandSymbol = null;
  };

  craftingListWindow.prototype.numVisibleRows = function() {
    return this.maxItems();
  };

  craftingListWindow.prototype.makeCommandList = function() {
    // this.addOriginalCommands(); // 元の呼び出しは削除またはコメントアウト
    this.createSortedCommandList(); // 新しいメソッドを呼び出す
  };

  craftingListWindow.prototype.createSortedCommandList = function() {
    const learnedRecipes = $gameParty._craftingLearnedRecipes;
    if (!learnedRecipes || learnedRecipes.length === 0) {
      return; // 習得済みレシピがなければ何もしない
    }
  
    const recipeDataList = [];
  
    for (let i = 0; i < learnedRecipes.length; i++) {
      const recipeKeyName = learnedRecipes[i];
      if (!recipeKeyName) {
        console.error(`ItemCombinationMZ Error in createSortedCommandList: Invalid recipe name found in learned list at index ${i}.`);
        continue;
      }
      const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
      if (!recipeDetails) {
        console.error(`ItemCombinationMZ Error in createSortedCommandList: Recipe details not found for learned recipe "${recipeKeyName}". Skipping.`);
        continue;
      }
      const itemId = recipeDetails[0]; // 完成品のアイテムID
      const item = $dataItems[itemId];
      if (!item) {
          console.error(`ItemCombinationMZ Error in createSortedCommandList: Item data not found for ID ${itemId} (from recipe "${recipeKeyName}"). Skipping.`);
          continue;
      }
  
      // ★レシピ名(シンボル用)、表示名、アイテムID、有効状態をオブジェクトとして格納
      recipeDataList.push({
        symbol: recipeKeyName, // コマンドのシンボルとして使用
        name: item.name,       // 表示名（<comboAmount>適用前の基本名）
        itemId: itemId,        // ソート用
        enabled: $gameParty.canCombine(recipeKeyName, 1) // リスト表示時の有効/無効 (常に1個分で判定)
      });
    }
  
    // ★アイテムIDの若い順 (昇順) にソート
    recipeDataList.sort((a, b) => a.itemId - b.itemId);
  
    // ★ソートされた順序でコマンドをリストに追加
    for (const data of recipeDataList) {
      const item = $dataItems[data.itemId]; // 再度アイテムデータを取得 (getComboAmountのため)
      const amount = getComboAmount(item);
      const displayName = amount > 1 ? `${data.name} ×${amount}` : data.name;
      this.addCommand(displayName, data.symbol, data.enabled);
    }
  };

  /*
  craftingListWindow.prototype.addOriginalCommands = function() {
    const numberOfLearnedRecipes = $gameParty._craftingLearnedRecipes;
    for(let i = 0; i < numberOfLearnedRecipes.length; i++){
      const recipeKeyName = $gameParty._craftingLearnedRecipes[i];
      if (!recipeKeyName) {
        console.error(`ItemCombinationMZ Error in addOriginalCommands: Invalid recipe name found in learned list at index ${i}.`);
        continue; 
      }
      const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
      if (!recipeDetails) {
        console.error(`ItemCombinationMZ Error in addOriginalCommands: Recipe details not found for learned recipe "${recipeKeyName}". Skipping.`);
        continue; 
      }
      const itemId = recipeDetails[0];
      const item = $dataItems[itemId];
      if (!item) {
          console.error(`ItemCombinationMZ Error in addOriginalCommands: Item data not found for ID ${itemId} (from recipe "${recipeKeyName}"). Skipping.`);
          continue; 
      }
      // ★修正: canCombine に合成予定個数を渡す (リスト表示時は常に1個分で判定)
      const enabled = $gameParty.canCombine(recipeKeyName, 1); 
      const nameAndSymbol = item.name;

      if (!nameAndSymbol) {
          console.warn(`ItemCombinationMZ Warning in addOriginalCommands: Item ID ${itemId} has no name. Using placeholder.`);
      }
      const amount = getComboAmount(item); 
      const displayName = amount > 1 ?
          `${nameAndSymbol || `Item ${itemId}`} ×${amount}` : 
          (nameAndSymbol || `Item ${itemId}`);
      this.addCommand(displayName, recipeKeyName, enabled); 
	  }
   };*/

  craftingListWindow.prototype.isCurrentItemEnabled = function() {
    const index = craftingDetailsWindow.prototype.currentItemIndex; // This might be problematic if details window isn't primary
    const symbol = this.currentSymbol(); // Use current symbol of this list window
    if (!symbol) return false;
    // const recipeKeyName = $gameParty._craftingLearnedRecipes[index]; // This index is from details window
    // ★修正: canCombine に合成予定個数を渡す (リストの有効無効判定時は1で良いか、シーンの現在値か？ここでは1)
    return $gameParty.canCombine(symbol, 1);
  };

  craftingListWindow.prototype.processOk = function() {
    craftingListWindow._lastCommandSymbol = this.currentSymbol();
    Window_Command.prototype.processOk.call(this);
  };

  craftingListWindow.prototype.selectLast = function() {
    this.selectSymbol(craftingListWindow._lastCommandSymbol);
  };

  function craftingDetailsWindow() {
    this.initialize.apply(this, arguments);
  };

  craftingDetailsWindow.prototype = Object.create(Window_Base.prototype);
  craftingDetailsWindow.prototype.constructor = craftingDetailsWindow;

  // ★新規追加: 一括合成ボタンの矩形情報
  craftingDetailsWindow.prototype._bulkCraftMinusButtonRect = null;
  craftingDetailsWindow.prototype._bulkCraftPlusButtonRect = null;

  craftingDetailsWindow.prototype.standardFontSize = function() {
    if (Window_Base && Window_Base.prototype && typeof Window_Base.prototype.standardFontSize === 'function') {
        try {
            return Window_Base.prototype.standardFontSize.call(this);
        } catch (e) {
            console.error("ItemCombinationMZ: standardFontSize 呼び出し中に予期せぬエラー:", e);
            return 26; 
        }
    } else {
        console.warn("ItemCombinationMZ: Window_Base.prototype.standardFontSize が見つかりませんでした。デフォルト値を返します。");
        return 26; 
    }
};

  craftingDetailsWindow.prototype.drawRequiredTools = function(y) {
    const item = this.currentRecipeItem();
    if (!item) {
        this.changeTextColor(this.systemColor());
        this.drawText(requiredToolText , 0, y, this.width, 'center');
        this.resetTextColor();
        this.drawText("レシピ情報エラー", 0, y + this.lineHeight(), this.width, 'center');
        return;
    }
    const tools = getRequiredTools(item); 
  
    this.changeTextColor(this.systemColor());
    this.drawText(requiredToolText , 0, y, this.width, 'center');
    this.resetTextColor();
  
    if (tools.length === 0) {
        this.drawText("Tidak Ada", 0, y + this.lineHeight(), this.width, 'center');
        return;
    }
  
    tools.forEach((tool, index) => {
        const toolItem = $dataItems[tool.id];
        if (!toolItem) {
            console.error(`ItemCombinationMZ Error in drawRequiredTools: Tool item ID ${tool.id} not found.`);
            const yPos = y + this.lineHeight() * (index + 1);
            this.changePaintOpacity(false);
            this.drawText(`道具ID ${tool.id} 不明`, this.width / 2 - 80, yPos, 200, 'left');
            this.resetTextColor();
            this.changePaintOpacity(true);
            return; 
        }
        const yPos = y + this.lineHeight() * (index + 1);
        this.drawItemToolStatus(toolItem, tool.required, yPos); 
    });
  };

  craftingDetailsWindow.prototype.drawItemToolStatus = function(item, requiredAmount, y) {
    if (!item) {
        console.error(`ItemCombinationMZ Error in drawItemToolStatus: Invalid item data received.`);
        this.changePaintOpacity(false);
        this.drawText("道具情報エラー", this.width / 2 - 80, y, 200, 'left'); // 元のエラー表示
        this.resetTextColor();
        this.changePaintOpacity(true);
        return;
    }
    const currentAmount = $gameParty.numItems(item);
    const hasEnough = currentAmount >= requiredAmount;
  
    // ウィンドウのコンテンツ描画領域の幅を取得
    const contentsWidth = this.contentsWidth(); // this.innerWidth でも可 (パディング考慮済み)
  
    // 各要素のテキストと幅を準備
    const itemName = item.name || `Item ${item.id}`;
    const possessionText = `${currentAmount}/${requiredAmount}`;
    const colonText = ': ';
  
    const possessionTextWidth = this.textWidth(possessionText);
    const colonWidth = this.textWidth(colonText);
    const iconWidthWithPadding = ImageManager.iconWidth + 4; // アイコン幅 + 右側のパディング
  
    // 右側ブロック（コロン + 所持数）の合計幅
    const rightBlockWidth = colonWidth + possessionTextWidth;
  
    // アイテム名に割り当てられる最大幅
    // (全体幅 - 右側ブロック幅 - アイコン幅 - 左右の最小限の余白)
    const itemNameMaxWidth = contentsWidth - rightBlockWidth - iconWidthWithPadding - this.itemPadding() * 2;
  
    const ww = this.contentsWidth(); // contentsWidth を使う
  const iconSpace = ImageManager.iconWidth + 4;

  // 右半分 (コロン + 所持数)
  const rightText = colonText + possessionText;
  const rightTextWidth = this.textWidth(rightText);
  const rightStartX = Math.max(ww / 2 + 6, ww - this.itemPadding() - rightTextWidth); // 右寄せしつつ、最低でも中央右から

  // 左半分 (アイテム名 + アイコン)
  // アイテム名は右寄せなので、まずアイコンの位置を決める
  // アイコンは、右側テキストブロックの開始位置より左で、かつアイテム名のためのスペースを考慮
  const namePlaceWidth = rightStartX - this.itemPadding() - iconSpace - 4; // アイテム名が使えるおおよその幅
  // const iconX = rightStartX - iconSpace - 4 - Math.min(this.textWidth(itemName), namePlaceWidth); // ちょっと複雑
  const iconX_alt = ww / 2 - iconSpace + 6; // 素材のアイコンX座標に近い値 (中央より少し右)
                                          // ただし、これだと名前が左に来る
  const itemNameMaxWidthForRightAlign = ww / 2 - iconSpace - 12; // 素材の名前幅に近い値

  // drawIconAndParams のレイアウト:
  // アイテム名: 0 から ww / 2 - 38 の範囲で右寄せ
  // アイコン: ww / 2 - 32
  // コロン: ww / 2 + 6
  // 数値: コロンの右

  const nameX = 0;
  const nameW = ww / 2 - 38; // 素材の名前と同じ幅とX
  const finalIconX = ww / 2 - 32; // 素材のアイコンと同じX
  const colonAndNumX = ww / 2 + 6; // 素材のコロンと同じX

  
  
  
    this.changePaintOpacity(hasEnough);
    this.changeTextColor(hasEnough ? ColorManager.normalColor() : ColorManager.hpGaugeColor1());
  
    // 描画部分でこれらの X, W を使う
  this.drawIcon(item.iconIndex || 0, finalIconX, y);
  this.drawText(itemName, nameX, y, nameW, 'right');
  this.drawText(colonText, colonAndNumX, y, colonWidth, 'left');
  this.drawText(possessionText, colonAndNumX + colonWidth, y, possessionTextWidth, 'left');
  
  
    this.resetTextColor();
    this.changePaintOpacity(true);
  };

craftingDetailsWindow.prototype.currentRecipeItem = function() {
  // ★修正: シーンから現在のレシピシンボルを取得するように変更
  const scene = SceneManager._scene;
  if (scene instanceof Scene_CraftingMenu) {
    const recipeKeyName = scene.currentRecipeSymbol();
    if (recipeKeyName) {
        return $gameParty.getRecipeItem(recipeKeyName);
    }
  }
  // fallback or if currentItemIndex is still needed for some reason
  const index = this.currentItemIndex; // This might need re-evaluation
  if (index >= 0 && index < $gameParty._craftingLearnedRecipes.length) {
    const recipeKeyName = $gameParty._craftingLearnedRecipes[index];
    return $gameParty.getRecipeItem(recipeKeyName);
  }
  return null;
};

  craftingDetailsWindow.prototype.currentItemIndex = 0; // This might be deprecated by scene's currentSymbol

  craftingDetailsWindow.prototype.initialize = function(rect, scene) {
    Window_Base.prototype.initialize.call(this, rect);
    this._scene = scene;
    this._inputCooldown = 0;
    this._inputProcessedThisFrame = false;
    this.update();
  };

  craftingDetailsWindow.prototype.update = function() {
    if (SceneManager.isSceneChanging() || !this.visible || !this.isOpen()) {
         Window_Base.prototype.update.call(this);
         return;
    }
    Window_Base.prototype.update.call(this);
  
    if (this._inputCooldown > 0) {
        this._inputCooldown--;
    }
    this._inputProcessedThisFrame = false;
    this.processBulkCraftTouch(); // タッチ処理の呼び出しはここに残す
  
    this.contents.clear();
    this.drawDetailsName(0, this.width);
  
    const scene = this._scene; // シーンへの参照を早めに取得
    const recipeKeyName = scene.currentRecipeSymbol();
    let currentY = this.fittingHeight(1); // アイテム名の下からの開始Y座標 (fittingHeight(1)はアイテム名1行分と仮定)
                                         // もしアイテム名が2行になる場合などは調整してください。
                                         // drawDetailsName の描画高さを考慮した値にします。
                                         // 例えば、drawDetailsName で makeFontBigger/Smaller しているなら、
                                         // その高さを考慮した値。ここでは仮に this.lineHeight() * 1.5 など。
                                         // 今回は元のコードに合わせて this.fittingHeight(2) から開始してみます。
    //currentY = this.fittingHeight(2); // 元の bulkControlsY の開始位置に合わせる
  
    // ★ 個数指定UIの描画とY座標の更新
    let bulkControlsHeight = 0; // 個数指定UIが占める高さ
    if (recipeKeyName && scene.isBulkCraftAllowedForRecipe(recipeKeyName)) {
        this.drawBulkCraftControls(currentY);
        bulkControlsHeight = this.fittingHeight(0.5); // 個数指定UIの高さ (1行分＋少し余白と仮定、適宜調整)
                                                     // fittingHeight(1) or lineHeight() で十分かも
    }
    currentY += bulkControlsHeight; // 個数指定UIが表示された場合のみY座標を加算
  
    // ★ 必要素材の描画 (Y座標を currentY に基づいて設定)
    const ingredientsY = currentY; // Y座標調整
    this.drawIngredient(ingredientsY);
    currentY += this.fittingHeight(Math.max(1, (recipeKeyName ? $gameParty.ingredients(recipeKeyName) : []).length)) + 10; // 素材表示の高さ + 少し余白
  
    // ★ 必要道具の描画 (Y座標を currentY に基づいて設定)
    /*const toolY = currentY;
    this.drawRequiredTools(toolY);
    let toolsHeight = this.fittingHeight(1); // "Alat yg dibutuhkan"ラベル分は最低確保
    const itemForTools = this.currentRecipeItem();
    if (itemForTools) {
        const tools = getRequiredTools(itemForTools);
        if (tools.length > 0) {
          toolsHeight = this.fittingHeight(tools.length + 1); // ラベル + 道具リストの高さ
        }
    }
        */
    const toolY = this.fittingHeight(5) + 73; // 素材表示の下
    this.drawRequiredTools(toolY);
    //currentY += toolsHeight;
  
    // ★ 成功率の描画 (Y座標を currentY に基づいて設定)
    // (成功率表示を消しているので、この部分は実質的に何もしないが、Y座標計算のため残すか、
    //  あるいは drawFailure のY座標計算に直接影響させる)
    // const chanceY = currentY;
    // this.drawComboChance(0, chanceY); // コメントアウトされているはず
    // currentY += this.lineHeight(); // 成功率表示があった場合の1行分の高さ (表示しないなら加算不要)
  
    // ★ 失敗時アイテムの描画 (Y座標を currentY に基づいて設定)
    // 成功率表示がないので、Y座標は直前の道具表示の下からになる
    const failureY = currentY + 6; // 少し余白
    this.drawFailure(failureY);
  
    // processBulkCraftTouch(); // タッチ処理はupdateの最初の方に移動済み
  };

  craftingDetailsWindow.prototype.drawDetailsName = function(y, width) {
    const itemId = getItemIdAndSetOpacity(this); // this (window) を渡す
    if (itemId !== null && $dataItems[itemId]) {
      drawItemNameAndDescription(this, itemId, y, width);
    } else {
      this.resetTextColor();
      this.changePaintOpacity(false); 
      this.contents.fontSize = this.standardFontSize();
      this.drawText("レシピ情報エラー", 0, y + 10, width, 'center');
      console.warn(`ItemCombinationMZ: Skipping drawing details for invalid itemId: ${itemId}`);
    }
  };

  // ★修正: getItemIdAndSetOpacity の中で現在の合成予定個数を考慮して canCombine を呼ぶ
  const getItemIdAndSetOpacity = _window => {
    // _window は craftingDetailsWindow のインスタンス
    const scene = _window._scene; // シーンへの参照を使用
    if (!(scene instanceof Scene_CraftingMenu)) {
        _window.changePaintOpacity(false);
        return null;
    }

    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) {
        _window.changePaintOpacity(false);
        return null;
    }
  
    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    if (!recipeDetails) {
      console.error(
        `ItemCombinationMZ Error: Recipe details not found for "${recipeKeyName}". `
      );
      _window.changePaintOpacity(false); 
      return null; 
    }
    
    // ★修正: canCombine に現在の合成予定個数を渡す
    const currentCraftAmount = scene.getCurrentCraftAmount(recipeKeyName);
    _window.changePaintOpacity($gameParty.canCombine(recipeKeyName, currentCraftAmount));
  
    return recipeDetails[0]; // 完成品アイテムID
  };

  const drawItemNameAndDescription = (_window, itemId, y, width) => {
    const TRACK_TAG = "ShowCraftedCount"; 
    if (!itemId || !$dataItems[itemId]) {
      console.error(`ItemCombinationMZ Error: Invalid item ID (${itemId}) passed to drawItemNameAndDescription.`);
      _window.resetTextColor();
      _window.changePaintOpacity(false);
      _window.contents.fontSize = _window.standardFontSize();
      _window.drawText("アイテム情報エラー", 0, y + 10, width, 'center');
      return; 
    }
  
    const item = $dataItems[itemId];
    const baseDisplayName = getDisplayName(item); // これは基本生成量込みの名前
    let possessionTextToDraw = "";

    if (item.meta[TRACK_TAG]) {
      const currentPossession = $gameParty.numItems(item);
      possessionTextToDraw = `${trackedPossessionSuffixStart}${trackedPossessionPrefix} ${currentPossession}${trackedPossessionSuffixEnd}`;
    }

    _window.resetTextColor();
    _window.makeFontBigger(); 
    const itemNameFontSize = _window.contents.fontSize; 

    if (possessionTextToDraw) {
        const nameTextWidth = _window.textWidth(baseDisplayName);
        const possessionFontSize = itemNameFontSize - 14; 
        _window.contents.fontSize = possessionFontSize; 
        const possessionTextWidth = _window.textWidth(possessionTextToDraw);
        _window.contents.fontSize = itemNameFontSize; 

        const totalTextWidth = nameTextWidth + possessionTextWidth + 4; 
        let currentX = (width - totalTextWidth) / 2;
        if (currentX < 0) currentX = 0;

        _window.drawText(baseDisplayName, currentX, y + 10, nameTextWidth, 'left');
        currentX += nameTextWidth + 4;

        _window.contents.fontSize = possessionFontSize; 
        _window.changeTextColor(ColorManager.textColor(6)); 
        const yOffset = (itemNameFontSize - possessionFontSize) / 2 -4; 
        _window.drawText(possessionTextToDraw, currentX, y + 10 + yOffset, possessionTextWidth, 'left');

        _window.resetTextColor();
        _window.contents.fontSize = itemNameFontSize; 
    } else {
        _window.drawText(baseDisplayName, 0, y + 10, width, 'center');
    }
    _window.makeFontSmaller(); 
  };

  // ★新規追加: 一括合成コントロール描画
  craftingDetailsWindow.prototype.drawBulkCraftControls = function(y) {
    const scene = this._scene;
    const recipeKeyName = scene.currentRecipeSymbol();

    if (!recipeKeyName || !scene.isBulkCraftAllowedForRecipe(recipeKeyName)) {
        this._bulkCraftMinusButtonRect = null;
        this._bulkCraftPlusButtonRect = null;
        return; // 一括合成不可なら描画しない
    }

    const currentAmount = scene.getCurrentCraftAmount(recipeKeyName);
    const maxAmount = scene.getMaxBulkAmountForRecipe(recipeKeyName);

    this.resetFontSettings();
    const lineHeight = this.lineHeight();
    const padding = this.itemPadding();
    
    const areaWidth = this.innerWidth - padding * 2;
    const controlY = y;

    // ラベル
    const labelText = bulkCraftAmountText;
    const labelWidth = this.textWidth(labelText);
    // this.drawText(labelText, padding, controlY, labelWidth, 'left');

    // ボタンと数値表示
    const buttonWidth = this.textWidth(bulkCraftPlusButtonText) + padding * 2; // ボタンの幅をテキストに合わせる
    const numWidth = this.textWidth("x" + maxAmount.toString()) + padding; // 最大桁数で幅確保

    const totalControlsWidth = buttonWidth * 2 + numWidth + labelWidth + padding * 2;
    let currentX = (this.innerWidth - totalControlsWidth) / 2;
    if (currentX < padding) currentX = padding;


    this.drawText(labelText, currentX, controlY, labelWidth, 'left');
    currentX += labelWidth + padding /2;

    // マイナスボタン
    this._bulkCraftMinusButtonRect = new Rectangle(currentX, controlY, buttonWidth, lineHeight);
    this.changePaintOpacity(currentAmount > 1);
    this.drawText(bulkCraftMinusButtonText, this._bulkCraftMinusButtonRect.x, this._bulkCraftMinusButtonRect.y, this._bulkCraftMinusButtonRect.width, 'center');
    currentX += buttonWidth;

    // 現在の個数
    this.changePaintOpacity(true);
    this.drawText("x" + currentAmount, currentX, controlY, numWidth, 'center');
    currentX += numWidth;

    // プラスボタン
    this._bulkCraftPlusButtonRect = new Rectangle(currentX, controlY, buttonWidth, lineHeight);
    this.changePaintOpacity(currentAmount < maxAmount);
    this.drawText(bulkCraftPlusButtonText, this._bulkCraftPlusButtonRect.x, this._bulkCraftPlusButtonRect.y, this._bulkCraftPlusButtonRect.width, 'center');
    
    this.changePaintOpacity(true); // 最後に透明度を戻す
    this.resetFontSettings();
  };

  // ★新規追加: 一括合成ボタンのタッチ処理
  craftingDetailsWindow.prototype.processBulkCraftTouch = function() {
    if (!this.isOpen() || !this.active) {
        return;
    }
    if (this._inputCooldown > 0 || this._inputProcessedThisFrame) {
        return;
    }
  
    if (TouchInput.isTriggered()) {
        const scene = this._scene;
        const recipeKeyName = scene.currentRecipeSymbol();
        if (!recipeKeyName || !scene.isBulkCraftAllowedForRecipe(recipeKeyName)) {
            return;
        }
  
        const touchPos = new Point(TouchInput.x, TouchInput.y);
        const localPos = this.worldTransform.applyInverse(touchPos);
        let amountChangeRequested = 0; // 0:なし, 1:プラス, -1:マイナス
  
        if (this._bulkCraftMinusButtonRect && this._bulkCraftMinusButtonRect.contains(localPos.x, localPos.y)) {
            if (scene.getCurrentCraftAmount(recipeKeyName) > 1) {
                amountChangeRequested = -1;
            }
        } else if (this._bulkCraftPlusButtonRect && this._bulkCraftPlusButtonRect.contains(localPos.x, localPos.y)) {
            if (scene.getCurrentCraftAmount(recipeKeyName) < scene.getMaxBulkAmountForRecipe(recipeKeyName)) {
                amountChangeRequested = 1;
            }
        }
  
        if (amountChangeRequested !== 0) {
            // ★シーンに直接メソッド呼び出しではなく、リクエストを送る
            scene.requestBulkCraftAmountChange(amountChangeRequested);
            SoundManager.playCursor();
            this._inputCooldown = 7; // クールダウン
            this._inputProcessedThisFrame = true; // フレーム内処理済み
        }
    }
  };


  craftingDetailsWindow.prototype.drawIngredient = function(y) {
    drawGuideText(this, y); // Y座標調整
    
    const scene = this._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) {
        this.drawText("素材情報エラー", 0, y + this.lineHeight(), this.width, 'center');
        return;
    }
    const ingredientArray = $gameParty.ingredients(recipeKeyName);
    const currentCraftAmount = scene.getCurrentCraftAmount(recipeKeyName);

    if (!ingredientArray) {
        console.error(`ItemCombinationMZ Error in drawIngredient: Failed to get ingredient array for "${recipeKeyName}".`);
        this.drawText("素材情報エラー", 0, y + this.lineHeight(), this.width, 'center');
        return;
    }
    if (ingredientArray.length === 0) {
        this.drawText("なし", 0, y + this.lineHeight(), this.width, 'center');
        return;
    }

    for(let i = 0; i < ingredientArray.length; i++) {
      const itemId = ingredientArray[i][0];
      const baseRequiredAmount = ingredientArray[i][1];
      const totalRequiredAmount = baseRequiredAmount * currentCraftAmount; // ★修正

      const ingredient = $dataItems[itemId];
      if (!ingredient) {
          console.error(`ItemCombinationMZ Error in drawIngredient: Ingredient item ID ${itemId} not found.`);
          const yPos = (y + this.lineHeight()) + this.lineHeight() * i;
          this.changePaintOpacity(false);
          this.drawText(`素材ID ${itemId} 不明`, 0, yPos, this.width / 2 - 38, 'right');
          this.resetTextColor();
          this.changePaintOpacity(true);
          continue; 
      }
      setTextColor(this, ingredient, totalRequiredAmount); // ★修正: totalRequiredAmount を使用
      drawIconAndParams(this, i, ingredient, totalRequiredAmount, y + this.lineHeight()); // ★修正
	  }
	  this.resetTextColor();
    this.changePaintOpacity(true);
  };

  const drawGuideText = (_window, y) => {
    _window.changeTextColor(_window.systemColor());
    const text = requiredItemText;
    _window.drawText(text, 0, y, _window.width, "center");
    _window.resetTextColor();
  };

  // getIngredientArray は不要になった (直接 $gameParty.ingredients を使う)

  const setTextColor = (_window, ingredient, totalRequiredAmount) => { // ★修正: 引数名変更
    if ($gameParty.numItems(ingredient) >= totalRequiredAmount) {
      _window.resetTextColor();
      _window.changePaintOpacity(true);
    } else {
      _window.changeTextColor(ColorManager.hpGaugeColor1());
      _window.changePaintOpacity(false); // 足りない場合は少し薄くする
    }
  };

  const drawIconAndParams = (_window, index, item, totalRequireNum, Y) => { // ★修正: 引数名変更
    if (!item) {
        console.error(`ItemCombinationMZ Error in drawIconAndParams: Invalid item data received.`);
        const y = Y + _window.lineHeight() * index;
        _window.changePaintOpacity(false);
        _window.drawText("素材情報エラー", 0, y, _window.width / 2 - 38, 'right');
        _window.resetTextColor();
        _window.changePaintOpacity(true);
        return;
    }

    const ww = _window.width;
    const y = Y + _window.lineHeight() * index;
    const numItems = $gameParty.numItems(item);
    const text = numItems + '/' + totalRequireNum; // ★修正
    const _x = ww / 2 + _window.textWidth(': ') + 6;
    _window.drawText(text, _x, y, ww / 2, 'left');
    _window.drawIcon(item.iconIndex || 0, ww / 2 - 32 , y);
    _window.drawText(item.name || `Item ${item.id}`, 0 , y, ww / 2 - 38, 'right');
    _window.drawText(': ', ww / 2 + 6 , y, ww / 2, 'left');

    // setTextColorで色が変わるので、ここでリセットは不要になった（呼び出し元で行う）
  };

  craftingDetailsWindow.prototype.drawComboChance = function(x, y) {
    /*
    this.resetTextColor();
    const scene = this._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) return;

    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    if (!recipeDetails || typeof recipeDetails[1] !== 'number') {
        console.error(`ItemCombinationMZ Error in drawComboChance: Invalid recipe details or chance data for "${recipeKeyName}".`);
        this.changeTextColor(ColorManager.textColor(10)); 
        this.drawText('成功率不明', x, y, this.width - 32 , 'center');
        this.resetTextColor();
        return;
    }

    const chance = recipeDetails[1] * 100;
    if (chance >= 100) { // 100%以上は常に成功として扱う
        this.changeTextColor(ColorManager.powerUpColor()); // 明るい色
    } else if (chance > 75){
      this.changeTextColor(ColorManager.textColor(3));
    } else if (chance > 50) {
      this.changeTextColor(ColorManager.textColor(14));
    } else if (chance > 25) {
      this.changeTextColor(ColorManager.textColor(20));
    } else {
      this.changeTextColor(ColorManager.textColor(10));
	  }
    if (!isNaN(chance)) {
        this.drawText(`成功率: ${chance.toFixed(0)} %`, x, y, this.width, 'center'); //★テキスト追加
    } else {
        this.drawText('成功率: --- %', x, y, this.width , 'center'); //★テキスト追加
    }
    this.resetTextColor();
    */
  };

  const doesSuccessWhenever = (_window) => { // ★修正: _window (craftingDetailsWindow) を引数に
    const scene = _window._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) return false;

    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    if (!recipeDetails || typeof recipeDetails[1] !== 'number') {
        return false;
    }
    return recipeDetails[1] >= 1;
  };

  const failureItem = (_window) => { // ★修正: _window を引数に
    const scene = _window._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) return null;

    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    if (!recipeDetails || typeof recipeDetails[2] !== 'number' || recipeDetails[2] <= 0) {
        return null;
    }
    const failureItemId = recipeDetails[2];
    const item = $dataItems[failureItemId];
    if (!item) {
        console.error(`ItemCombinationMZ Error in failureItem: Failure item ID ${failureItemId} (from recipe "${recipeKeyName}") not found in $dataItems.`);
        return null;
    }
    return item;
  };

  craftingDetailsWindow.prototype.drawFailure = function(y) { // ★修正: Y座標を引数で受け取る
    const item = failureItem(this); 
    if (failureText && item && !doesSuccessWhenever(this)) { 
      // const y = this.fittingHeight(5) + 32 * 6 + 6; // 元のY座標計算は削除
      this.changeTextColor(this.systemColor());
      this.drawText(failureText, 0, y, this.width, 'center');
      this.resetTextColor();
      const itemName = item.name || `Item ${item.id}`;
      this.drawText(itemName, 0, y + this.lineHeight(), this.width, 'center');
      const iconWidth = ImageManager.iconWidth;
      const iconX = Math.floor((this.width - this.textWidth(itemName)) / 2 - iconWidth);
      this.drawIcon(item.iconIndex || 0, iconX, y + this.lineHeight());
      this.resetTextColor();
    }
  };

  function craftingCombineCommand() {
    this.initialize.apply(this, arguments);
  }

  craftingCombineCommand.prototype = Object.create(Window_Command.prototype);
  craftingCombineCommand.prototype.constructor = craftingCombineCommand;

  craftingCombineCommand.prototype.initialize = function(rect, scene) { // ★修正: scene を引数に追加
    this._scene = scene; // ★新規追加
    Window_Command.prototype.initialize.call(this, rect);
    this.selectLast();
    this.deselect();
    this.deactivate();
  };

  craftingCombineCommand.prototype.initCommandPosition = function() {
    this._lastCommandSymbol = null;
  };

  craftingCombineCommand.prototype.update = function() {
	  Window_Command.prototype.update.call(this);
    // drawItemはmakeCommandListで描画内容が決まるので、ここでの毎フレーム呼び出しは不要かも
    // ただし、有効/無効状態やテキストが変わる場合はrefreshが必要
    // this.refresh(); // 必要に応じて
  };
  
  // ★修正: isCurrentItemEnabled と drawItem で合成予定個数を考慮
  craftingCombineCommand.prototype.isCurrentItemEnabled = function() { // index は使わない
    const scene = this._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    if (!recipeKeyName) {
        return false;
    }
    const currentCraftAmount = scene.getCurrentCraftAmount(recipeKeyName);
    return $gameParty.canCombine(recipeKeyName, currentCraftAmount);
  };

  // drawItem は Window_Command のものが使われる。makeCommandListで内容を更新する。
  craftingCombineCommand.prototype.makeCommandList = function() {
    const scene = this._scene;
    const recipeKeyName = scene.currentRecipeSymbol();
    let name = combineText;
    let enabled = false;

    if (recipeKeyName) {
        const currentCraftAmount = scene.getCurrentCraftAmount(recipeKeyName);
        const maxBulk = scene.getMaxBulkAmountForRecipe(recipeKeyName);
        
        if (maxBulk > 1 && scene.isBulkCraftAllowedForRecipe(recipeKeyName)) { // 一括合成可能なら個数表示
            name = `${combineText} (x${currentCraftAmount})`;
        }
        enabled = $gameParty.canCombine(recipeKeyName, currentCraftAmount);
    } else {
        // レシピが選択されていない場合など
        name = combineText; // 通常のテキスト
        enabled = false;
    }
    this.clearCommandList();
    this.addCommand(name, "Combine", enabled);
  };


  craftingCombineCommand.prototype.selectLast = function() {
    // this.selectSymbol(craftingDetailsWindow._lastCommandSymbol); // This might not be relevant
    this.select(0); // Always select the first (and only) command
  };

  craftingCombineCommand.prototype.processOk = function() {
    // craftingCombineCommand._lastCommandSymbol = this.currentSymbol(); // Only one symbol "Combine"
    Window_Command.prototype.processOk.call(this);
  };

  craftingCombineCommand.prototype.maxItems = function() {
    return 1;
  };

  craftingCombineCommand.prototype.maxCols = function() {
    return 1;
  };

  craftingCombineCommand.prototype.standardPadding = function() {
    return 6;
  };

  function Scene_CraftingMenu() {
    this.initialize.apply(this, arguments);
  }

  Scene_CraftingMenu.prototype = Object.create(Scene_MenuBase.prototype);
  Scene_CraftingMenu.prototype.constructor = Scene_CraftingMenu;

  // ★新規追加: シーンプロパティ
  Scene_CraftingMenu.prototype.initialize = function() {
    Scene_MenuBase.prototype.initialize.call(this);
    this._craftingAmounts = {};
    this._lastRecipeIndex = -1;
    // this._bulkInputCooldown = 0; // シーン側のクールダウンは不要
    this._requestedAmountChange = 0; // ★新規追加: 個数変更リクエスト (+1, -1, or 0)
  };
  
  // ★新規追加: ヘルパーメソッド群
  Scene_CraftingMenu.prototype.currentRecipeSymbol = function() {
    if (this._commandItemWindow) {
        return this._commandItemWindow.currentSymbol();
    }
    return null;
  };

  Scene_CraftingMenu.prototype.requestBulkCraftAmountChange = function(delta) {
    // ★注意: このメソッドは craftingDetailsWindow から呼ばれる
    // 実際の変更は次の update で行われる
    this._requestedAmountChange = delta;
};

  Scene_CraftingMenu.prototype.getMaxBulkAmountForRecipe = function(recipeKeyName) {
    if (!recipeKeyName) return DEFAULT_MAX_BULK_AMOUNT;
    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    // recipeDetails[3] に maxBulk が格納されている想定
    if (recipeDetails && recipeDetails.length > 3 && typeof recipeDetails[3] === 'number') {
        return Math.max(DEFAULT_MAX_BULK_AMOUNT, recipeDetails[3]);
    }
    return DEFAULT_MAX_BULK_AMOUNT;
  };
  
  Scene_CraftingMenu.prototype.isBulkCraftAllowedForRecipe = function(recipeKeyName) {
    return this.getMaxBulkAmountForRecipe(recipeKeyName) > 1;
  };

  Scene_CraftingMenu.prototype.getCurrentCraftAmount = function(recipeKeyName) {
    if (!recipeKeyName) return 1;
    return this._craftingAmounts[recipeKeyName] || 1;
  };

  Scene_CraftingMenu.prototype.changeCurrentCraftAmount = function(delta) {
    // このメソッドは handleBulkCraftAmountChange に役割を移譲
    // もしキーボード操作などでここが呼ばれるなら、内部で handleBulkCraftAmountChange を呼ぶ
    // 例: this.handleBulkCraftAmountChange(delta);
    // ただし、現状のコードでは直接呼ばれなくなったはず
    console.warn("Scene_CraftingMenu.changeCurrentCraftAmount is called, but should be using handleBulkCraftAmountChange");
};

  Scene_CraftingMenu.prototype.refreshRecipeDisplays = function() {
    if (this._commandDetailsWindow) {
        this._commandDetailsWindow.update(); // 詳細ウィンドウを強制再描画
    }
    if (this._commandCombineWindow) {
        this._commandCombineWindow.refresh(); // 合成ボタンをリフレッシュ (makeCommandListが呼ばれる)
    }
  };
  
  Scene_CraftingMenu.prototype.onRecipeSelectionChanged = function() {
    const newSymbol = this.currentRecipeSymbol();
    if (newSymbol) {
        if (!this._craftingAmounts[newSymbol]) { // まだ個数が設定されていなければ初期化
            this._craftingAmounts[newSymbol] = 1;
        }
    }
    this.refreshRecipeDisplays();
    this.updateHelp(); // ヘルプも更新
  };


  Scene_CraftingMenu.prototype.update = function() {
    Scene_MenuBase.prototype.update.call(this);
  
    // ★新規追加: 個数変更リクエストの処理
    if (this._requestedAmountChange !== 0) {
      const recipeKeyName = this.currentRecipeSymbol();
      if (recipeKeyName && this.isBulkCraftAllowedForRecipe(recipeKeyName)) {
          let currentAmount = this.getCurrentCraftAmount(recipeKeyName);
          const maxAmount = this.getMaxBulkAmountForRecipe(recipeKeyName);
          currentAmount += this._requestedAmountChange;
          currentAmount = Math.max(1, Math.min(currentAmount, maxAmount));
          this._craftingAmounts[recipeKeyName] = currentAmount;
          this.refreshRecipeDisplays(); // ★ここで再描画
      }
      this._requestedAmountChange = 0; // リクエストをクリア
    }
  
    // ... (元の update 関数の続き: updateHelpOnCursorMove, レシピ選択変更処理など)
    this.updateHelpOnCursorMove(); 
    if (this._commandItemWindow && this._commandItemWindow.active) {
        const currentIndex = this._commandItemWindow.index();
        if (this._lastRecipeIndex !== currentIndex) {
            this._lastRecipeIndex = currentIndex;
            this.onRecipeSelectionChanged();
        }
    }
  };

  Scene_CraftingMenu.prototype.updateHelpOnCursorMove = function() {
    // onRecipeSelectionChanged が呼ばれるので、ここでは不要になるか、
    // _lastItemIndex の管理が _lastRecipeIndex と重複する可能性
    // onRecipeSelectionChanged の中で updateHelp を呼ぶので、これは削除しても良いかも
    /*
    if (this._commandItemWindow.active && this._commandItemWindow.index() !== this._lastItemIndexForHelp) {
      this._lastItemIndexForHelp = this._commandItemWindow.index();
      this.updateHelp();
    }
    */
  };

  // updateDetails は onRecipeSelectionChanged と refreshRecipeDisplays でカバーされるので不要に
  /*
  Scene_CraftingMenu.prototype.updateDetails = function(){
    if (this._commandItemWindow.active) {
      // craftingDetailsWindow.prototype.currentItemIndex = this._commandItemWindow.index(); // 古い方法
    }
  };
  */

  Scene_CraftingMenu.prototype.create = function() {
    Scene_MenuBase.prototype.create.call(this);
    this._lastRecipeIndex = -1; // ★初期化
    // this._lastItemIndexForHelp = -1; // ヘルプ用インデックスも初期化

    this.createCommandWindow();
    // ★修正: ウィンドウにシーンの参照を渡す
    this.createDetailsWindow(this); 

    const isSwitchOn = combineExecutionSwitch <= 0 || $gameSwitches.value(combineExecutionSwitch);
    if (isSwitchOn) {
        this.createCombineWindow(this); // ★修正: ウィンドウにシーンの参照を渡す
    } else {
        this._commandCombineWindow = null; 
    }

    this.createHelpWindow();
    // 最初のレシピ選択と表示更新
    if (this._commandItemWindow.maxItems() > 0) {
        this._commandItemWindow.select(0); // 最初のアイテムを選択
        this._lastRecipeIndex = 0;
        this.onRecipeSelectionChanged(); // 初期表示を更新
    } else {
        this.updateHelp(); // レシピがない場合もヘルプ更新は試みる
    }
  };

  Scene_CraftingMenu.prototype.createCommandWindow = function() {
    const rect = this.commandWindowRect();
    this._commandItemWindow = new craftingListWindow(rect);
    this._commandItemWindow.setHandler('ok', this.commandCombine.bind(this));
    this._commandItemWindow.setHandler('cancel',this.commandCancel.bind(this));
    // カーソル移動ハンドラは update 内で index 変更を監視する方式に変更
    this.addWindow(this._commandItemWindow);
  };

  Scene_CraftingMenu.prototype.commandWindowRect = function() {
    const wx = 200;   
    const wy = this.mainAreaTop() + 100;   
    const ww = 280;
    const wh = Graphics.boxHeight - wy - 120;    
    return new Rectangle(wx, wy, ww, wh);
  };

Scene_CraftingMenu.prototype.commandCancel = function() {
  SceneManager.pop(); 
  if (CloseCommonEvent > 0) { // ★コモンイベント実行条件チェック
    $gameTemp.reserveCommonEvent(CloseCommonEvent);
  }
};

  Scene_CraftingMenu.prototype.createDetailsWindow = function(scene) { // ★修正: scene 引数
    const rect = this.detailsWindowRect();
    this._commandDetailsWindow = new craftingDetailsWindow(rect, scene); // ★修正: scene を渡す
    this.addWindow(this._commandDetailsWindow);
  };

  Scene_CraftingMenu.prototype.detailsWindowRect = function() {
    const wx = this._commandItemWindow.x + this._commandItemWindow.width; // ★X座標修正
    const wy = this._commandItemWindow.y;
    const ww = Graphics.boxWidth - wx -200;   
    const wh = this._commandItemWindow.height;
    return new Rectangle(wx, wy, ww, wh);
  };

  Scene_CraftingMenu.prototype.createCombineWindow = function(scene) { // ★修正: scene 引数
    const rect = this.combineWindowRect();
    this._commandCombineWindow = new craftingCombineCommand(rect, scene); // ★修正: scene を渡す
    this.addWindow(this._commandCombineWindow);
  };

  Scene_CraftingMenu.prototype.combineWindowRect = function() {
    const ww = 240;
    // 詳細ウィンドウの右下に配置するように調整
    const detailsRect = this.detailsWindowRect();
    const wx = detailsRect.x + (detailsRect.width - ww) / 2 + 10;
    //const wx = Graphics.boxWidth - 200 - ww; // 右端に合わせる形に変更（ヘルプウィンドウとの兼ね合い）
    // const wy = detailsRect.y + detailsRect.height + this.buttonSpacing(); // 詳細ウィンドウの下
    const wy = Graphics.boxHeight - this.calcWindowHeight(1, true) - 120 - 6; // ヘルプの上、少しマージン

    // 元のコードのY座標計算 (リストウィンドウと詳細ウィンドウの中間下部)
    // const x1 = this._commandItemWindow.width;
    // const x2 = (this._commandDetailsWindow.width + 400) / 2;    
    // const wx_original = this._commandItemWindow.x + this._commandItemWindow.width + ((Graphics.boxWidth - (this._commandItemWindow.x + this._commandItemWindow.width) - 200 - ww) / 2); // 中央寄せ
    // const wh_original = this._commandItemWindow.fittingHeight(1);
    // const wy_original = Graphics.boxHeight - wh_original - 12 - 120;   
    
    return new Rectangle(wx, wy, ww, this.calcWindowHeight(1, true));
  };

  Scene_CraftingMenu.prototype.helpWindowRect = function() {
    const wx = 200;   
    const wy = Graphics.boxHeight - 120;   
    const ww = Graphics.boxWidth - 400;    
    const wh = 120;    
    return new Rectangle(wx, wy, ww, wh);
};

Scene_CraftingMenu.prototype.createHelpWindow = function() {
  const rect = this.helpWindowRect();
  this._helpWindow = new Window_Help(rect); // ★Window_BaseからWindow_Helpに変更 (drawTextExのため)
  this.addWindow(this._helpWindow);
  // updateHelp(); // 初期表示は onRecipeSelectionChanged で行う
};

Scene_CraftingMenu.prototype.updateHelp = function() {
  if (this._helpWindow && this._commandItemWindow) { // activeチェックは不要かも
    const recipeKeyName = this.currentRecipeSymbol();
    let itemToShow = null;
    if (recipeKeyName) {
        const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
        if (recipeDetails) {
            const itemId = recipeDetails[0];
            itemToShow = $dataItems[itemId];
        }
    }
    // Window_Help.prototype.setItem を使う
    this._helpWindow.setItem(itemToShow); 
    
    // 以下はカスタムテキスト表示の場合 (Window_Baseのままならこちら)
    /*
    const noteText = this.getSelectedItemNote(); 
    this._helpWindow.contents.clear();
    this._helpWindow.resetFontSettings();
    this._helpWindow.contents.fontSize = DescriptionFontSize;
    const lineHeight = DescriptionFontSize + 8; // this._helpWindow.lineHeight() でも良い
    if (noteText !== null) { 
        this._helpWindow.drawTextEx(`\\FS[${DescriptionFontSize}]${noteText}`, 
            this._helpWindow.itemPadding(), this._helpWindow.itemPadding(), 
            this._helpWindow.contentsWidth());
    } else {
        this._helpWindow.drawTextEx(`\\FS[${DescriptionFontSize}]レシピ情報エラー`, 
            this._helpWindow.itemPadding(), this._helpWindow.itemPadding(), 
            this._helpWindow.contentsWidth());
    }
    */
  }
};

// getSelectedItemNote は Window_Help に item を渡す形式なら不要になる
/*
Scene_CraftingMenu.prototype.getSelectedItemNote = function() {
  if (!this._commandItemWindow) return null;
  const recipeKeyName = this.currentRecipeSymbol();
  if (!recipeKeyName) {
      return null;
  }
  const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
  if (!recipeDetails) {
      return null;
  }
  const itemId = recipeDetails[0];
  const item = $dataItems[itemId];
  if (!item) {
      return null;
  }
  let noteText = item.description || ""; 
  noteText = noteText.replace(/<[^>]*>/g, ""); // HTMLタグ除去
  return noteText;
};
*/

Scene_CraftingMenu.prototype.commandCombine = function() {
  const isSwitchOn = combineExecutionSwitch <= 0 || $gameSwitches.value(combineExecutionSwitch);
  if (!isSwitchOn || !this._commandCombineWindow) { 
    SoundManager.playBuzzer(); 
    this._commandItemWindow.activate(); 
    return; 
  }
  this._commandCombineWindow.selectLast();
  this._commandItemWindow.deactivate(); // ★リストを非アクティブに
  this._commandCombineWindow.activate();
  this._commandCombineWindow.setHandler('ok', this.onDetailsOk.bind(this));
  this._commandCombineWindow.setHandler('cancel',
    this.onDetailsCancel.bind(this)
  );
  // updateHelp(); // ここでは不要
};

  // ★修正: onDetailsOk で合成予定個数を考慮
  Scene_CraftingMenu.prototype.onDetailsOk = function() {
    const recipeKeyName = this.currentRecipeSymbol();
    if (!recipeKeyName) {
        SoundManager.playBuzzer();
        this.onDetailsCancel();
        return;
    }

    const currentCraftAmount = this.getCurrentCraftAmount(recipeKeyName); // ★合成予定個数を取得

    if (!$gameParty.canCombine(recipeKeyName, currentCraftAmount)) { // ★合成可能か再チェック
        console.warn(`ItemCombinationMZ Warning in onDetailsOk: Attempted to combine "${recipeKeyName}" x${currentCraftAmount} when it's not possible.`);
        SoundManager.playBuzzer();
        this.onDetailsCancel(); 
        return;
    }

    const ingredientArray = $gameParty.ingredients(recipeKeyName); 
    const recipeDetails = $gameParty._craftingRecipes[recipeKeyName];
    if (!recipeDetails) {
        console.error(`ItemCombinationMZ Critical Error in onDetailsOk: Recipe details for "${recipeKeyName}" vanished!`);
        SoundManager.playBuzzer();
        this.onDetailsCancel();
        return;
    }
    const resultItemId = recipeDetails[0];
    const resultItem = $dataItems[resultItemId]; 
    if (!resultItem) {
        console.error(`ItemCombinationMZ Critical Error in onDetailsOk: Result item data (ID: ${resultItemId}) not found!`);
        SoundManager.playBuzzer();
        this.onDetailsCancel();
        return;
    }

    const successChance = recipeDetails[1]; 
    const isSuccess = Math.random() < successChance;

    // 必要アイテム消費
    let consumeError = false;
    for (let i = 0; i < ingredientArray.length; i++) {
        const ingredientId = ingredientArray[i][0];
        const baseRequiredAmount = ingredientArray[i][1];
        const totalRequiredAmount = baseRequiredAmount * currentCraftAmount; // ★消費量も乗算
        const ingredient = $dataItems[ingredientId];
        if (!ingredient) {
            console.error(`ItemCombinationMZ Critical Error during consumption: Ingredient item ID ${ingredientId} not found!`);
            consumeError = true;
            break; 
        }
        if ($gameParty.numItems(ingredient) < totalRequiredAmount) {
             console.error(`ItemCombinationMZ Critical Error during consumption: Not enough of ingredient ID ${ingredientId}`);
             consumeError = true;
             break; 
        }
        $gameParty.loseItem(ingredient, totalRequiredAmount); // ★消費
    }
    // 道具消費 (個数に関わらず1セット)
    const requiredTools = getRequiredTools(resultItem);
    for (const toolInfo of requiredTools) {
        const toolItem = $dataItems[toolInfo.id];
        if (!toolItem || $gameParty.numItems(toolItem) < toolInfo.required) {
            console.error(`ItemCombinationMZ Critical Error during tool consumption: Tool ID ${toolInfo.id} missing or not enough.`);
            consumeError = true; // 道具不足もエラーとして扱う
            break;
        }
        
    }


    if (consumeError) {
        SoundManager.playBuzzer();
        this.onDetailsCancel(); // 消費をロールバックするならここだが、複雑なので中断のみ
        return;
    }

    if (isSuccess) {
        const baseGainAmount = getComboAmount(resultItem); 
        const finalGainAmount = baseGainAmount * currentCraftAmount; // ★生成量も乗算
        $gameParty.gainItem(resultItem, finalGainAmount);

         // --- ★ここから追加 ---
         if (craftedAmountVariableId > 0) { // ←読み込んだ定数を使う
          $gameVariables.setValue(craftedAmountVariableId, currentCraftAmount);
          //console.log(`Crafted ${currentCraftAmount} of ${resultItem.name}. Stored amount in variable ${craftedAmountVariableId}.`);
      }
        // --- ★ここまで追加 ---

        const itemType = resultItem.itypeId || 1; 
        const soundInfo = itemTypeSounds[itemType] || itemTypeSounds[1] || { name: "Decision1", volume: 90, pitch: 100, pan: 0 }; 
        const sound = {
            name: soundInfo.name || "Decision1",
            volume: soundInfo.volume || 90,
            pitch: soundInfo.pitch || 100,
            pan: soundInfo.pan || 0
        };
        if (sound.name) { 
             AudioManager.playSe(sound);
        } else {
             console.warn(`ItemCombinationMZ Warning: No valid sound found for item type ${itemType}.`);
        }
       if (resultItemIdVariableId > 0) {
            $gameVariables.setValue(resultItemIdVariableId, resultItemId);
       }
    } else {
        const failItemId = recipeDetails[2];
        if (failItemId > 0) {
            const failItem = $dataItems[failItemId];
            if (failItem) {
                // 失敗時アイテムは個数倍しない（仕様によるが、今回は1個とする）
                const failAmount = getComboAmount(failItem); // 失敗品にもcomboAmountが適用されるか？通常は1
                $gameParty.gainItem(failItem, failAmount); 
                SoundManager.playBuzzer(); 
            } else {
                console.error(`ItemCombinationMZ Error on combine failure: Failure item ID ${failItemId} not found.`);
                SoundManager.playBuzzer(); 
            }
        } else {
            SoundManager.playBuzzer(); 
        }
    }
    // SceneManager.pop(); // 前のシーンに戻る
    // または
    // this._commandItemWindow.activate();
    // this._commandCombineWindow.deactivate();
    // this.refreshRecipeDisplays(); // 表示を更新してシーンに留まる

    // 元のコードに合わせてマップに戻る
    SceneManager.goto(Scene_Map); 
    if (CloseCommonEvent > 0) { $gameTemp.reserveCommonEvent(CloseCommonEvent); }
  };

  Scene_CraftingMenu.prototype.onDetailsCancel = function() {
    this._commandItemWindow.activate(); // リストにフォーカスを戻す
    if (this._commandCombineWindow) {
        this._commandCombineWindow.deactivate();
        this._commandCombineWindow.deselect(); // 選択解除
    }
    // updateHelp(); // onRecipeSelectionChanged で呼ばれるので不要
    this.onRecipeSelectionChanged(); // 表示を元に戻すため
  };

  window.Scene_CraftingMenu = Scene_CraftingMenu;

  const _Game_Party_makeSaveContents = Game_Party.prototype.makeSaveContents;
  Game_Party.prototype.makeSaveContents = function() {
    const contents = _Game_Party_makeSaveContents.call(this);
    contents._craftingLearnedRecipes = this._craftingLearnedRecipes;
    // _craftingRecipes は $dataItems から再構築するのでセーブ不要
    return contents;
  };

  const _Game_Party_extractSaveContents = Game_Party.prototype.extractSaveContents;
  Game_Party.prototype.extractSaveContents = function(contents) {
    _Game_Party_extractSaveContents.call(this, contents);
    this._craftingLearnedRecipes = contents._craftingLearnedRecipes || [];
    // populateCraftingRecipes は Game_Party.initialize で呼ばれるので、
    // セーブデータロード後の $gameParty 再構築時に実行されるはず。
    // もしロード直後に必要なら明示的に呼ぶ。
    // this.populateCraftingRecipes(); // 通常は不要
  };


  const _Window_Help_refresh_ItemCombinationMZ = Window_Help.prototype.refresh;
Window_Help.prototype.refresh = function() {
    if (SceneManager._scene instanceof Scene_CraftingMenu) {
        this.contents.clear();

        if (this._text) {
            const xOffset = 10;
            const yOffset = 5;
            const padding = this.itemPadding();
            const lineHeight = this.calcTextHeight({ text: "あ", controlCharacters: false }, false) || DescriptionFontSize + 8; // 1行の高さを計算
            const maxWidth = this.innerWidth - padding * 2 - xOffset; // 描画可能な最大幅

            this.contents.fontSize = DescriptionFontSize; // フォントサイズ設定

            let currentY = padding + yOffset;
            const lines = this._text.split('\n'); // まずは明示的な改行コードで分割

            for (const explicitLine of lines) {
                let remainingText = explicitLine;
                while (remainingText.length > 0) {
                    let breakAt = remainingText.length;
                    // 幅に合わせて改行位置を探す (簡易的な処理)
                    while (this.textWidth(remainingText.substring(0, breakAt)) > maxWidth && breakAt > 0) {
                        breakAt--;
                    }
                    // 単語の途中で改行しないようにする処理 (より高度だが今回は省略)
                    // ひとまず文字単位で改行する
                    if (breakAt === 0 && remainingText.length > 0) breakAt = 1; // 最低1文字は進める

                    const lineToDraw = remainingText.substring(0, breakAt);
                    remainingText = remainingText.substring(breakAt);

                    // ★ drawText で描画
                    this.drawText(lineToDraw, padding + xOffset, currentY, maxWidth, 'left');
                    currentY += lineHeight;

                    if (currentY + lineHeight > this.contentsHeight()) break; // ウィンドウの高さを超えたら終了
                }
                if (currentY + lineHeight > this.contentsHeight()) break;
            }
        }
    } else {
        _Window_Help_refresh_ItemCombinationMZ.call(this);
    }
};
})();