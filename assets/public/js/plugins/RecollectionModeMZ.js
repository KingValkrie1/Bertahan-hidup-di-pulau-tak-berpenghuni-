/*:
 * @target MZ
 * @plugindesc 回想モード機能を追加します。
 * @author rinne_grid
 * 
 * @help
 * ============================================================================
 * RecollectionModeMZ - 回想モードプラグイン（改造版）
 * ============================================================================
 * 
 * このプラグインはアドベンチャーゲーム等でよく見られる
 * シーン回想及びCGモードを追加します。
 * 
 * 【改造版の追加機能】
 * - 説明文の複数行表示対応（\\n で改行可能）
 * - 1行目の制御文字を2行目以降に自動継承
 * - フォントサイズ、色、揃えの行ごとの制御
 * - 下端基準の描画（複数行でも自然な配置）
 * 
 * ============================================================================
 * ■ 基本的な使い方
 * ============================================================================
 * 
 * 1. プラグインパラメータ「回想イベント設定」に回想情報を登録
 * 2. 各イベントに以下を設定：
 *    - サムネイル画像（解放時）
 *    - 未解放サムネイル画像（オプション）
 *    - 説明文（解放時）
 *    - 未解放説明文（オプション）
 *    - 解放スイッチID
 *    - 再生するコモンイベントID
 * 
 * 3. ゲーム中、特定の条件で解放スイッチをONにする
 * 4. タイトル画面の「回想モード」から閲覧可能になる
 * 
 * ============================================================================
 * ■ 説明文の制御文字（改造版の機能）
 * ============================================================================
 * 
 * 【改行】
 * \\n  : 改行（バックスラッシュ2つ + n）
 * 例: 第一章\\n運命の出会い
 * 
 * 【テキスト揃え】（1行目で指定すると全行に継承される）
 * \\ac : 中央揃え
 * \\ar : 右揃え
 * \\al : 左揃え（デフォルト）
 * 
 * 【フォントサイズ】（1行目で指定すると全行に継承される）
 * \\FS[数値] : フォントサイズ変更
 * 例: \\FS[24]大きい文字\\FS[14]小さい文字
 * 
 * 【テキスト色】（1行目で指定すると全行に継承される）
 * \\C[数値] : 文字色変更
 * 例: \\C[2]赤い文字\\C[0]通常色
 * 
 * 【縦方向中央揃え】
 * \\vc : テキスト全体を縦方向で中央に配置
 * ※必ず説明文の先頭に記述してください
 * 
 * ============================================================================
 * ■ 制御文字の継承ルール（重要）
 * ============================================================================
 * 
 * 1行目に記述した制御文字は、2行目以降に自動的に継承されます。
 * 各行で個別に指定した場合は、その行のみ設定が上書きされます。
 * 
 * 【例1: 全行に同じ設定を適用】
 * \\ac\\FS[24]関係：信頼\\n好感度125以上で深夜
 * → 両行とも「中央揃え・サイズ24」
 * 
 * 【例2: 2行目だけ変更】
 * \\ac\\FS[24]タイトル\\n\\FS[16]サブタイトル
 * → 1行目: 中央揃え・サイズ24
 * → 2行目: 中央揃え（継承）・サイズ16（上書き）
 * 
 * 【例3: 行ごとに完全に別設定】
 * \\ac\\FS[20]第一章\\n\\ar\\FS[14](Chapter 1)
 * → 1行目: 中央揃え・サイズ20
 * → 2行目: 右揃え・サイズ14
 * 
 * 【例4: 複雑な組み合わせ】
 * \\ac\\FS[24]\\C[2]重要イベント\\n進行度80%以上\\n\\ar深夜のみ
 * → 1行目: 中央揃え・サイズ24・赤色
 * → 2行目: 中央揃え・サイズ24・赤色（全て継承）
 * → 3行目: 右揃え（上書き）・サイズ24・赤色（継承）
 * 
 * ============================================================================
 * ■ 複数行テキストの表示位置
 * ============================================================================
 * 
 * 複数行のテキストは、サムネイル画像の「下端」を基準に上方向に伸びます。
 * 
 * [イメージ図]
 * ┌────────────┐
 * │  サムネイル画像  │
 * │                  │
 * │    1行目テキスト │← 上に伸びる
 * │    2行目テキスト │← 下端位置（基準）
 * └────────────┘
 * 
 * これにより、行数が変わってもテキストの下端位置が固定され、
 * 見た目が崩れにくくなります。
 * 
 * ============================================================================
 * ■ プラグインコマンド
 * ============================================================================
 * 
 * 【回想に戻る】
 * 回想用のコモンイベントから、回想モード用の画面に戻るためのコマンドです。
 * 回想用のコモンイベントの一番最後で必ずこのコマンドを実行してください。
 * 通常時（回想モード以外のゲーム中）ではこのコマンドは無視されます。
 * 
 * 【回想モードを開く】
 * マップ画面から直接回想モードを開きます。
 * イベントコマンドやメニューから呼び出すことができます。
 * 
 * ============================================================================
 * ■ スイッチ共有機能
 * ============================================================================
 * 
 * 「回想解放スイッチセーブデータ共有」を「する」に設定すると、
 * 全セーブデータ間で回想の解放状態を共有します。
 * 
 * 【動作】
 * - どのセーブデータで回想を解放しても、他のセーブでも閲覧可能
 * - タイトル画面表示時に全セーブファイルをスキャンして統合
 * - ニューゲーム開始時も過去の解放状態が反映される
 *
 *
 * @param recModeBgm
 * @text [回想モードBGM設定]
 * @desc
 *
 * @param recModeBgmName
 * @parent recModeBgm
 * @text BGMファイル名
 * @desc 回想モードで再生するBGM名を指定します。拡張子不要です
 * @type file
 * @dir audio/bgm
 * @default blank_memories
 *
 * @param recModeBgmPan
 * @parent recModeBgm
 * @text BGMの位相
 * @desc 再生するBGMの位相(左右どちら寄りで再生するか)を指定します。0の場合中央です
 * @type number
 * @min -100
 * @max 100
 * @default 0
 *
 * @param recModeBgmPitch
 * @parent recModeBgm
 * @text BGMのピッチ
 * @desc 再生するBGMのピッチ(再生速度)を指定します。0の場合は元の楽曲の速さです
 * @type number
 * @min 50
 * @max 150
 * @default 100
 *
 * @param recModeBgmVolume
 * @parent recModeBgm
 * @text BGMの音量
 * @desc 再生するBGMの音量を指定します。
 * @type number
 * @min 0
 * @max 100
 * @default 90
 *
 *
 *
 * @param recModeSelectWindow
 * @text [回想・CG選択設定]
 * @desc
 *
 * @param recModeSelectWindowX
 * @parent recModeSelectWindow
 * @text x座標
 * @desc 回想モード・CG選択ウィンドウのX座標を指定します
 * @type number
 * @default 260
 *
 * @param recModeSelectWindowY
 * @parent recModeSelectWindow
 * @text Y座標
 * @desc 回想モード・CG選択ウィンドウのY座標を指定します
 * @type number
 * @default 180
 *
 * @param recModeSelectWindowRecoTitle
 * @parent recModeSelectWindow
 * @text 回想メニュー名
 * @desc タイトル画面に追加する回想モード用の文字列を指定します
 * @type string
 * @default 回想モード
 *
 * @param recModeSelectWindowSelectReco
 * @parent recModeSelectWindow
 * @text 回想の選択肢名
 * @desc 回想・CG選択ウィンドウのうち、回想側に設定する選択肢の文字列を指定します
 * @type string
 * @default 回想を見る
 *
 * @param recModeSelectWindowSelectCg
 * @parent recModeSelectWindow
 * @text CGの選択肢名
 * @desc 回想・CG選択ウィンドウのうち、CG側に設定する選択肢の文字列を指定します
 * @type string
 * @default CGを見る
 *
 * @param recModeSelectWindowBackTitle
 * @parent recModeSelectWindow
 * @text タイトルに戻る選択肢名
 * @desc 回想・CG選択ウィンドウのうち、タイトルに戻る選択肢の文字列を指定します
 * @type string
 * @default タイトルに戻る
 *
 *
 *
 * @param recModeList
 * @text [回想リストウィンドウの設定]
 * @desc
 *
 * @param recModeListItemColumn
 * @parent recModeList
 * @text 1画面あたりの列数
 * @desc 回想リストウィンドウの1画面あたりに表示する列数を指定します
 * @type number
 * @default 2
 *
 * @param recModeListItemRow
 * @parent recModeList
 * @text 1画面あたりの行数
 * @desc 回想リストウィンドウの1画面あたりに表示する行数を指定します
 * @type number
 * @default 2
 *
 * @param recModeListIsDisplayText
 * @parent recModeList
 * @text CG説明テキストの表示有無
 * @desc 回想リストウィンドウのCGに説明テキストを表示するかどうかを選択します
 * @type boolean
 * @on する
 * @off しない
 * @default true
 *
 * @param recModeListDisplayPosition
 * @parent recModeList
 * @text CG説明テキストの表示位置
 * @desc CG説明テキストの表示位置を指定します。
 * @type select
 * @option center
 * @option right
 * @option left
 * @default center
 *
 * @param recModeListNeverWatchPictureName
 * @parent recModeList
 * @text 未開放の時に表示する画像
 * @desc 回想が未開放の時に表示する画像ファイル名を指定します(拡張子は不要です)
 * @type file
 * @dir img/pictures
 * @default never_watch_picture
 *
 * @param recModeListNeverWatchTextName
 * @parent recModeList
 * @text 未開放の時に表示するテキスト
 * @desc 回想が未開放の時に表示するテキストを指定します
 * @type string
 * @default ？？？
 *
 *
 *
 * @param sandboxMapId
 * @text 回想用一時マップID
 * @desc 回想用に一時敵に利用するマップを指定します。何もないマップを指定してください。
 * @type number
 * @default 1
 * 
 * @param shareSaveSwitches
 * @text 回想解放スイッチセーブデータ共有
 * @desc 回想解放スイッチセーブデータ共有するかを選択します
 * @type boolean
 * @on する
 * @off しない
 * @default false
 *
 * @param recoCgSettingList
 * @text 回想情報ファイル
 * @desc 回想情報を定義したファイルを指定します。
 * @type file
 * @dir img/system
 * @default RecollectionModeMZData.json
 *
 *
 * @param devParameter
 * @text [開発向けパラメータ]
 * @desc
 *
 * @param devParameterDevTools
 * @parent devParameter
 * @text 起動時の開発者ツールの表示有無
 * @desc デスクトップ版において、ゲーム起動時に開発者ツールも一緒に起動するかどうかを指定します
 * @type boolean
 * @on する
 * @off しない
 * @default false
 * 
 * @param recollectionModeSwitchId    
 * @text 回想モードONスイッチID
 * @desc 回想モード中にONにするスイッチのIDを指定します。
 * @type switch
 * @default 1
 *        
 * @command backToRecoMode
 * @text 回想に戻る
 * @desc 回想用のコモンイベントの一番最後で必ずこのコマンドを利用する必要があります。                         
 * 
 * @command OpenRecollectionMode
 * @text 回想モードを開く
 * @desc 現在のマップから回想モードに入ります。
 * 
 * @param recollectionEvents
 * @type struct<RecollectionEvent>[]
 * @text 回想イベント設定
 * @desc 回想イベントごとの設定を指定します
 *
 */
/*~struct~RecollectionEvent:
 * @param thumbnail
 * @type file
 * @dir img/pictures
 * @text サムネイル画像
 * @desc 回想リストに表示するサムネイル画像
 *
 * @param description
 * @type string
 * @text 回想の説明文
 * @desc この回想に関する説明テキスト
 *
 * @param lockedThumbnail
 * @type file
 * @dir img/pictures
 * @text 未解放サムネイル画像
 * @desc 未解放の際に表示するサムネイル画像
 *
 * @param lockedDescription
 * @type string
 * @text 未解放説明文
 * @desc 未解放状態で表示する説明テキスト
 *
 * @param unlockSwitch
 * @type switch
 * @text 解放スイッチ
 * @desc この回想を解放するためのスイッチ
 *
 * @param commonEventId
 * @type common_event
 * @text 再生コモンイベント
 * @desc サムネイルをクリックした際に再生されるコモンイベント
 *
 *
 * 
 *
 * 
 
*/

//-----------------------------------------------------------------------------
// ◆ プラグイン設定
//-----------------------------------------------------------------------------
let rngdRecollectionModeMZSettings = {};

let recollectionEvents = [];

let fromMapScene = false; // マップから回想モードに入った場合に true にするフラグ

const rngdRecollectionGlobalContents = {
switches: {}
};

let rngdSetReceivedSwitchObj = new Game_Switches();

let shareSaveSwitches = false;

(() => {
    // 回想スイッチ共有用の専用グローバル変数
let rngdRecollectionSharedSwitches = new Game_Switches();
let rngdRecollectionSwitchesLoaded = false; // ロード完了フラグ
//let mergedRecollectionSwitches = null; // マージ結果を保持するグローバル変数
//let isSwitchMergingComplete = false;   // マージ処理が完了したかを示すフラグ
//-----------------------------------------------------------------------------
// ◆ DataManager関数
//-----------------------------------------------------------------------------

//-------------------------------------------------------------------------
// ● スイッチのみロードする
//-------------------------------------------------------------------------
DataManager.loadGameSwitch = function(savefileId) { // 第2引数 isSwitchInitialize を削除 (使わない)
    const saveName = this.makeSavename(savefileId);
    // StorageManager.loadObject は Promise<any> を返す
    return StorageManager.loadObject(saveName).then(contents => {
        const loadedSwitches = new Game_Switches(); // ★ 新しいインスタンスを作成
        if (contents && contents.switches && contents.switches._data) {
             // ★ 読み込んだスイッチデータ (_data 配列) のみを新しいインスタンスにコピー
             //    ディープコピーが望ましいが、スイッチデータは単純な true/false の配列なので浅いコピーでも問題ない可能性が高い
             // loadedSwitches._data = contents.switches._data.slice();
             // より安全な方法: 値を一つずつ設定する
             for (let i = 0; i < contents.switches._data.length; i++) {
                 if (contents.switches._data[i] === true) {
                     loadedSwitches.setValue(i, true);
                 }
             }
             console.log(`DataManager.loadGameSwitch (save ${savefileId}): Loaded switch data into NEW instance:`, loadedSwitches._data.filter(v => v).length, "switches ON"); // ONの数を確認
        } else {
             console.log(`DataManager.loadGameSwitch (save ${savefileId}): No contents or switch data found.`);
        }
        // ★ グローバルな $gameSwitches は変更せず、読み込んだデータを持つ新しいインスタンスを返す
        return loadedSwitches;
    }).catch(error => {
        // ロードエラー時も新しい空の Game_Switches インスタンスを返すか、null を返す
        console.warn(`DataManager.loadGameSwitch (save ${savefileId}): Failed to load - ${error}`);
        // return new Game_Switches(); // 空のインスタンスを返す
        return null; // または null を返して呼び出し元でチェックする (setRecollectionSwitches側でnullチェックが必要)
    });
};


DataManager.createGameObjectSwitch = function() {
    $gameSwitches      = new Game_Switches();
};

DataManager.createGameObjectRecoSwitch = function(recoSwitchObj) {
    $gameSwitches      = recoSwitchObj;
};

DataManager.extractSaveContentsSwitches = function(contents) {
    if(contents !== undefined && contents !== null) {
        $gameSwitches = contents.switches;
    }
};

DataManager.loadDataFileForRecollectionMode = function(name, src) {
    const xhr = new XMLHttpRequest();
    const url = "img/system/" + src;
    window[name] = null;
    xhr.open("GET", url);
    xhr.overrideMimeType("application/json");
    xhr.onload = () => this.onXhrLoad(xhr, name, src, url);
    xhr.onerror = () => this.onXhrError(name, src, url);
    xhr.send();
};


//-----------------------------------------------------------------------------
// ◆ プラグインの制御
//-----------------------------------------------------------------------------

// プラグインコマンドの登録
PluginManager.registerCommand("RecollectionModeMZ", "OpenRecollectionMode", () => {
fromMapScene = true; // マップシーンから起動されたことを記録
SceneManager.push(Scene_Recollection); // 回想モードのシーンに遷移
});
// 回想イベントのデータ取得
//追加した部分
const pluginName = "RecollectionModeMZ";

const parameters = PluginManager.parameters(pluginName);



// recollectionEventsにプラグイン設定から値を読み込む
try {
    // ★★★ デバッグログ追加 ★★★
    const eventsParam = parameters["recollectionEvents"] || "[]";
    console.log("Raw recollectionEvents parameter:", eventsParam);
    recollectionEvents = JSON.parse(eventsParam).map(event => {
         // 個々のイベントが文字列化されている場合を考慮
         if (typeof event === 'string') {
             try {
                 return JSON.parse(event);
             } catch (parseError) {
                 console.error("Failed to parse individual recollection event:", event, parseError);
                 return null; // パース失敗したものは null にする
             }
         }
         return event; // すでにオブジェクトならそのまま返す
    }).filter(event => event !== null); // パース失敗したものを除去
    // ★★★ デバッグログ追加 ★★★
    console.log("Parsed recollectionEvents:", recollectionEvents);

    // recollectionEvents を rngdRecollectionModeMZSettings に格納
    rngdRecollectionModeMZSettings["recollectionEvents"] = recollectionEvents;
    // ★★★ デバッグログ追加 ★★★
    console.log("Assigned to settings:", rngdRecollectionModeMZSettings["recollectionEvents"]);

} catch (error) {
    console.error("Failed to load or parse recollection events parameter:", error);
    recollectionEvents = []; // エラー時は空配列を保証
    rngdRecollectionModeMZSettings["recollectionEvents"] = []; // 設定にも空配列を保証
}


// BGM設定の取得
rngdRecollectionModeMZSettings["recModeBgm"]                                            = {};
rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmName"]                          = parameters["recModeBgmName"];
rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmPan"]                           = Number(parameters["recModeBgmPan"]);
rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmPitch"]                         = Number(parameters["recModeBgmPitch"]);
rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmVolume"]                        = Number(parameters["recModeBgmVolume"]);
rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmObj"]                           = {
    name    : rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmName"],
    pan     : rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmPan"],
    pitch   : rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmPitch"],
    volume  : rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmVolume"]
};

// 回想・CG選択設定の取得
rngdRecollectionModeMZSettings["recModeSelectWindow"]                                   = {};
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowX"]           = Number(parameters["recModeSelectWindowX"]);
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowY"]           = Number(parameters["recModeSelectWindowY"]);
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowRecoTitle"]   = String(parameters["recModeSelectWindowRecoTitle"]);
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowSelectReco"]  = String(parameters["recModeSelectWindowSelectReco"]);
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowSelectCg"]    = String(parameters["recModeSelectWindowSelectCg"]);
rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowBackTitle"]   = String(parameters["recModeSelectWindowBackTitle"]);

// 回想リストウィンドウ設定の取得
rngdRecollectionModeMZSettings["recModeList"]                                           = {};
rngdRecollectionModeMZSettings["recModeList"]["recModeListItemColumn"]                  = Number(parameters["recModeListItemColumn"]);
rngdRecollectionModeMZSettings["recModeList"]["recModeListItemRow"]                     = Number(parameters["recModeListItemRow"]);
rngdRecollectionModeMZSettings["recModeList"]["recModeListIsDisplayText"]               = eval(String(parameters["recModeListIsDisplayText"] || "true"));
rngdRecollectionModeMZSettings["recModeList"]["recModeListDisplayPosition"]             = parameters["recModeListDisplayPosition"];
rngdRecollectionModeMZSettings["recModeList"]["recModeListNeverWatchPictureName"]       = parameters["recModeListNeverWatchPictureName"];
rngdRecollectionModeMZSettings["recModeList"]["recModeListNeverWatchTextName"]          = parameters["recModeListNeverWatchTextName"];

// サンドボックスマップIDの取得
rngdRecollectionModeMZSettings["sandboxMapId"]                                          = Number(parameters["sandboxMapId"]);

// 回想用スイッチ共有設定の取得
//rngdRecollectionModeMZSettings["shareSaveSwitches"]                                     = eval(String(parameters["shareSaveSwitches"] || "false"));
shareSaveSwitches = (parameters["shareSaveSwitches"] || false);

// 回想情報ファイル情報の取得
//rngdRecollectionModeMZSettings["recoCgSettingList"]                                     = parameters["recoCgSettingList"];

// 回想情報ファイル情報の取得
rngdRecollectionModeMZSettings["devParameterDevTools"]                                  = eval(String(parameters["devParameterDevTools"] || "false"));

/*rngdRecollectionModeMZSettings["recollectionEvents"] = [
    {
        "thumbnail": "image_20241103_225456", // サムネイル画像名（img/pictures内のファイル名）
        "common_event_id": 1 // 実行したいコモンイベントのID
    },
    {
        "thumbnail": "Actor1_1",
        "common_event_id": 2
    },
    // 追加の回想イベントをここに定義
];*/

//DataManager.loadDataFileForRecollectionMode(rngdRecollectionModeMZSettings["recoCgSettingList"], rngdRecollectionModeMZSettings["recoCgSettingList"]);

// プラグインパラメータの取得 (回想モードONスイッチID)
rngdRecollectionModeMZSettings["recollectionModeSwitchId"] = Number(parameters["recollectionModeSwitchId"]) || 1;

if(rngdRecollectionModeMZSettings["devParameterDevTools"] && window.hasOwnProperty("nw")) {
    const win = nw.Window.get();
    win.showDevTools();
}

PluginManager.registerCommand(pluginName, "backToRecoMode", args => {
    Scene_Recollection.prototype.rngd_exit_scene();
});


// ===============================================================
    // ◆ DataManager の上書き定義 (shareSaveSwitches が true の場合)
    // ===============================================================
    // ★★★ この if ブロック全体を即時関数 (() => { ... })(); の内側に配置 ★★★
    if(shareSaveSwitches) {
        //console.log("test: Applying DataManager overrides for shared switches.");

        // --- DataManager.makeSaveContents ---
        // (変更なし、元のエイリアスがあればそのまま)
        

    }

})();

function Sprite_RecoButton() {
    this.initialize(...arguments);
}

Sprite_RecoButton.prototype = Object.create(Sprite_Clickable.prototype);
Sprite_RecoButton.prototype.constructor = Sprite_RecoButton;

Sprite_RecoButton.prototype.initialize = function() {
    Sprite_Clickable.prototype.initialize.call(this);
};

Sprite_RecoButton.prototype.setClickHandler = function(method) {
    this._clickHandler = method;
};

Sprite_RecoButton.prototype.onClick = function() {
    if(this._clickHandler) {
        this._clickHandler();
    } else {
        Input.virtualClick();
    }
};

Sprite_RecoButton.prototype.blockWidth = function() {
    return Graphics.width;
};

Sprite_RecoButton.prototype.blockHeight = function() {
    return Graphics.height;
};


//-----------------------------------------------------------------------------
// ◆ Scene関数
//-----------------------------------------------------------------------------

//=========================================================================
// ■ Scene_Recollection
//=========================================================================
// 回想用のシーン関数です
//=========================================================================
function Scene_Recollection() {
    this.initialize.apply(this, arguments);
    // 既存データオブジェクトのバックアップ
    rngdRecollectionModeMZSettings["dataSystem_optTransparent"] = $dataSystem.optTransparent;
}

Scene_Recollection.prototype = Object.create(Scene_Base.prototype);
Scene_Recollection.prototype.constructor = Scene_Recollection;

Scene_Recollection.prototype.initialize = function() {
    Scene_Base.prototype.initialize.call(this);
    // 既存データオブジェクトのバックアップ (必要ならそのまま)
    // rngdRecollectionModeMZSettings["dataSystem_optTransparent"] = $dataSystem.optTransparent;

    this._autosaveSwitches = null; // オートセーブのスイッチ情報保持用
    this._loadingAutosave = false; // オートセーブ読み込み中フラグ
};

Scene_Recollection.prototype.create = function() {
    Scene_Base.prototype.create.call(this);
    this.preloadPicture();
    this.createWindowLayer();
    this.createCommandWindow();
};

// 回想モードのカーソル
Scene_Recollection.rec_list_index = 0;

// 回想モードの再読み込み判定用 true: コマンドウィンドウを表示せず回想リストを表示 false:コマンドウィンドウを表示
Scene_Recollection.reload_rec_list = false;

Scene_Recollection.prototype.preloadPicture = function() {
    const recollectionEvents = rngdRecollectionModeMZSettings["recollectionEvents"];
    
    // 配列が存在し、かつ空でない場合のみ実行
    if (Array.isArray(recollectionEvents) && recollectionEvents.length > 0) {
        recollectionEvents.forEach(function(event) {
            if (event.thumbnail) {
                ImageManager.loadPicture(event.thumbnail);
            }
            if (event.lockedThumbnail) {
                ImageManager.loadPicture(event.lockedThumbnail);
            }
        });
    }
};



Scene_Recollection.prototype.createRecollectionCommandRect = function() {
    const ww = this.mainCommandWidth();
    const wh = this.calcWindowHeight(3, true);
    const wx = rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowX"];
    const wy = rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowY"];
    return new Rectangle(wx, wy, ww, wh);
};

Scene_Recollection.prototype.createDummyCommandRect = function() {
    return new Rectangle(0, 0, 100, 200);
};

Scene_Recollection.prototype.createRecListCommandRect = function() {
    return new Rectangle(0, 0, Graphics.width, Graphics.height);
};

Scene_Recollection.prototype.createCommandWindow = function() {
    // 「回想リスト画面」のウィンドウを直接作成し、表示・有効化
    const recListRect = this.createRecListCommandRect();
    this._rec_list = new Window_RecList(recListRect);
    this._rec_list.setHandler('ok', this.commandDoRecMode.bind(this));
    this._rec_list.setHandler('cancel', this.commandBackTitle.bind(this));  // キャンセルでタイトルに戻る

    this.addWindow(this._rec_list);
    this._rec_list.activate();
    this._rec_list.select(0);  // 最初のアイテムを選択
};


//-------------------------------------------------------------------------
// ● 開始処理
//-------------------------------------------------------------------------
Scene_Recollection.prototype.start = function() {
    Scene_Base.prototype.start.call(this);
    AudioManager.playBgm(rngdRecollectionModeMZSettings["recModeBgm"]["recModeBgmObj"]);

    // 回想モードONスイッチをONにする
    const switchId = rngdRecollectionModeMZSettings["recollectionModeSwitchId"];
    console.log(`Scene_Recollection.start: Attempting to set switch ${switchId} to true.`); // ★ログ追加
    $gameSwitches.setValue(switchId, true);
    console.log(`Scene_Recollection.start: Switch ${switchId} value is now: ${$gameSwitches.value(switchId)}`); // ★ログ追加

    // shareSaveSwitches が false の場合のみオートセーブ読み込み処理を行う
    if (!shareSaveSwitches) {
        this._loadingAutosave = true;
        this._autosaveSwitches = null; // 念のためリセット
        console.log("Recollection: Loading autosave switches..."); // デバッグログ

        // ファイルID 0 (オートセーブ) からスイッチ情報のみ読み込む
        // 第2引数 false は現在の $gameSwitches を初期化しないオプション
        DataManager.loadGameSwitch(0, false)
            .then(switches => {
                this._autosaveSwitches = switches;
                console.log("Recollection: Autosave switches loaded successfully.", this._autosaveSwitches); // デバッグログ
            })
            .catch(error => {
                console.warn("Recollection: Failed to load autosave switches. Assuming no switches unlocked from autosave.", error);
                // オートセーブがない、または読み込みに失敗した場合は、空のスイッチオブジェクトを作成
                this._autosaveSwitches = new Game_Switches();
            })
            .finally(() => {
                this._loadingAutosave = false;
                // 読み込み完了後にリストウィンドウをリフレッシュして再描画
                if (this._rec_list) {
                    this._rec_list.refresh();
                }
                console.log("Recollection: Autosave switch loading finished."); // デバッグログ
            });
    } else {
        // shareSaveSwitches が true の場合は、現在の $gameSwitches を使う
        // ロード時/ニューゲーム時に setRecollectionSwitches で統合されている想定
        // リストウィンドウの初回リフレッシュを行う
        if (this._rec_list) {
            this._rec_list.refresh();
        }
    }

    // ★★★ 元のコードにあったリフレッシュ処理は削除またはコメントアウト ★★★
    // this._rec_list.refresh(); // 非同期読み込み完了前に呼ばれるとデータが反映されないため削除
};


//-------------------------------------------------------------------------
// ● 更新処理
//-------------------------------------------------------------------------
Scene_Recollection.prototype.update = function() {
    Scene_Base.prototype.update.call(this);

};

const _Scene_Map_update = Scene_Map.prototype.update;
Scene_Map.prototype.update = function() {
    _Scene_Map_update.call(this);

// フラグが有効であり、かつイベントが終了している場合に回想モードに戻る
if ($gameTemp._rngd_needsReturningToRecollection && !$gameMap.isEventRunning()) {
    $gameTemp._rngd_needsReturningToRecollection = false; // ★フラグをここでリセット
    SceneManager.push(Scene_Recollection);
    // this.returnToRecollection = false; // ← 元のこの行は不要なので削除またはコメントアウト
}
};

//-------------------------------------------------------------------------
// ● 「回想を見る」を選択した際のコマンド
//-------------------------------------------------------------------------
Scene_Recollection.prototype.commandShowRecollection = function() {
    // モードウィンドウの無効化とリストウィンドウの有効化
    this.do_exchange_status_window(this._rec_window, this._rec_list);
    this._mode = "recollection";
};

//-------------------------------------------------------------------------
// ● 「CGを見る」を選択した際のコマンド
//-------------------------------------------------------------------------
Scene_Recollection.prototype.commandShowCg = function() {
    this.do_exchange_status_window(this._rec_window, this._rec_list);
    this._mode = "cg";
};

//-------------------------------------------------------------------------
// ● 「タイトルに戻る」を選択した際のコマンド
//-------------------------------------------------------------------------
Scene_Recollection.prototype.commandBackTitle = function() {
    Scene_Recollection.rec_list_index = 0;

    // 回想モードONスイッチをOFFにする  <--- 追加
    //$gameSwitches.setValue(rngdRecollectionModeMZSettings["recollectionModeSwitchId"], false);

    // BGMを停止 - ここを追加
    AudioManager.stopBgm();

    if (fromMapScene) {
        // マップシーンから回想モードに入った場合、マップシーンに戻る
        fromMapScene = false; // フラグをリセット
        SceneManager.pop();   // 前のシーン（マップ）に戻る
    } else {
        // タイトル画面から回想モードに入った場合、タイトルに戻る
        AudioManager.playBgm($dataSystem.titleBgm);
        SceneManager.goto(Scene_Title);
    }
};


//-------------------------------------------------------------------------
// ● 回想orCGモードから「キャンセル」して前の画面に戻った場合のコマンド
//-------------------------------------------------------------------------
Scene_Recollection.prototype.commandBackSelectMode = function() {
    this.do_exchange_status_window(this._rec_list, this._rec_window);
};

//-------------------------------------------------------------------------
// ● 回想orCGモードにおいて、実際の回想orCGを選択した場合のコマンド
//-------------------------------------------------------------------------
Scene_Recollection.prototype.commandDoRecMode = function() {
    const target_index = this._rec_list.index();
    // recollectionEvents を rngdRecollectionModeMZSettings から取得
    const event = rngdRecollectionModeMZSettings["recollectionEvents"][target_index];
    // イベントが存在し、コモンイベントIDが設定されている場合
    if (event && event.commonEventId) {
        
        const unlockSwitchId = event.unlockSwitch;
        let isUnlocked = false;

        // --- 解放状態の判定ロジックを drawItem と同様に修正 ---
        if (unlockSwitchId == 0 || unlockSwitchId == null) {
            isUnlocked = true;
        } else {
                isUnlocked = rngdRecollectionSharedSwitches.value(unlockSwitchId);
                console.log(`Recollection Check (Shared Global Var): Switch ${unlockSwitchId} is ${isUnlocked}`);
        }
        // --- 判定ロジックここまで ---

        if (isUnlocked) {
            // ★★★ マップ遷移前のスイッチ状態を確認 ★★★
        const switchId = rngdRecollectionModeMZSettings["recollectionModeSwitchId"];
        $gameSwitches.setValue(switchId, true);
        console.log(`commandDoRecMode: Before transfer, switch ${switchId} value is: ${$gameSwitches.value(switchId)}`);
        // ★★★ ここまで追加 ★★★
            console.log(`Recollection Play: Event ${event.commonEventId} unlocked. Starting...`); // デバッグログ
            // 1. sandboxMapId で指定されたマップへ移動予約
            const sandboxMapId = rngdRecollectionModeMZSettings["sandboxMapId"];
            if (sandboxMapId > 0) {
                const transferX = 0;
                const transferY = 0;
                $gamePlayer.reserveTransfer(sandboxMapId, transferX, transferY, $gamePlayer.direction(), 0);
                console.log(`Transfer reserved to Map ID: ${sandboxMapId} (${transferX}, ${transferY})`);
            } else {
                console.warn("sandboxMapId is not set or invalid. Transfer skipped.");
            }

            // 2. コモンイベントを実行予約
            $gameTemp.reserveCommonEvent(event.commonEventId);

            // 3. マップシーンへ遷移
            SceneManager.goto(Scene_Map);
            // Scene_Map.prototype.returnToRecollection は Scene_Map 側の update でチェックするので、
            // ここで設定するのではなく、$gameTemp など一時変数を使う方がより安全かもしれません。
            // 例: $gameTemp._rngd_needsReturningToRecollection = true; (Scene_Map 側の修正も必要)
            // ※元のコードのままでも動作はすると思われます。
            Scene_Map.prototype.returnToRecollection = true; // ← 元のコードのまま

        } else {
            console.log(`Recollection Play: Event ${event.commonEventId} is locked. Playing buzzer.`); // デバッグログ
            SoundManager.playBuzzer(); // 解放されていない場合はブザー音
            this._rec_list.activate(); // 未解放の場合はリストに戻る
        }
    } else {
        console.warn(`Recollection Play: Invalid event data at index ${target_index} or no commonEventId.`); // デバッグログ
        SoundManager.playBuzzer(); // イベントが無効な場合もブザー音
        this._rec_list.activate(); // イベントが無効な場合もリストに戻る
    }
};



Scene_Recollection.prototype.commandDummyOk = function() {
    if(this._cg_sprites_index < this._cg_sprites.length - 1) {;
        this._cg_sprites[this._cg_sprites_index].visible = false;
        this._cg_sprites_index++;
        this._cg_sprites[this._cg_sprites_index].visible = true;
        SoundManager.playOk();

        this._dummy_window.activate();
    } else {
        SoundManager.playOk();
        this.commandDummyCancel();
        this._dummy_window.visible = false;
    }
};

Scene_Recollection.prototype.commandDummyCancel = function() {
    this._cg_sprites.forEach(function(obj) {
        obj.visible = false;
        obj = null;
    });
    // this.do_exchange_status_window(this._dummy_window, this._rec_list);
    this._dummy_window.visible = false;
    this._rec_list.activate();
};

// コモンイベントから呼び出す関数
// Scene_Recollection.prototype.rngd_exit_scene を修正
Scene_Recollection.prototype.rngd_exit_scene = function() {
    console.log("Executing backToRecoMode: Preparing to return to Scene_Recollection"); // デバッグ用ログ

    // ★★★ スイッチ共有モードの場合、現在の $gameSwitches の状態をグローバルマージ結果に反映 ★★★
        // isSwitchMergingComplete のチェックを削除し、rngdRecollectionSharedSwitches を参照するように修正
        if (rngdRecollectionSharedSwitches) {
            console.log("backToRecoMode: Merging current $gameSwitches before returning."); // デバッグ用ログ
            const events = rngdRecollectionModeMZSettings["recollectionEvents"];
            if (events && Array.isArray(events)) {
                events.forEach(recoEvent => {
                    if (!recoEvent) return; // イベントデータがなければスキップ
                    const switchId = Number(recoEvent.unlockSwitch); // 解放スイッチIDを取得
                    if (switchId > 0) { // スイッチIDが有効かチェック
                        // 現在の $gameSwitches で ON になっていたら、rngdRecollectionSharedSwitches でも ON にする
                        if ($gameSwitches.value(switchId) === true) {
                            // まだ rngdRecollectionSharedSwitches で OFF だった場合のみログを出力（任意）
                            if (!rngdRecollectionSharedSwitches.value(switchId)) { // ←修正
                                 console.log(`Merging switch ${switchId} from $gameSwitches to global.`); // デバッグ用ログ
                            }
                            rngdRecollectionSharedSwitches.setValue(switchId, true); // ←修正
                        }
                        // 注意: ここでは $gameSwitches が OFF の場合に rngdRecollectionSharedSwitches を OFF にする処理は入れない
                    }
                });
                // ログ出力も rngdRecollectionSharedSwitches を参照するように修正
                console.log("Global merged switches after merging $gameSwitches (in exit_scene):", rngdRecollectionSharedSwitches._data); // ←修正
            }
       }
       // ★★★ ここまで追加 ★★★

    // SceneManager.push を使って回想リストシーンを重ねる (元の処理)
    SceneManager.push(Scene_Recollection);
};

//-------------------------------------------------------------------------
// ● ウィンドウの無効化と有効化
//-------------------------------------------------------------------------
// win1: 無効化するウィンドウ
// win2: 有効化するウィンドウ
//-------------------------------------------------------------------------
Scene_Recollection.prototype.do_exchange_status_window = function(win1, win2) {
    win1.deactivate();
    win1.visible = false;
    win2.activate();
    win2.visible = true;
};
//-------------------------------------------------------------------------
// ● セーブ・ロード・ニューゲーム時に必要なスイッチをONにする
//-------------------------------------------------------------------------
//-------------------------------------------------------------------------
// ● セーブ・ロード・ニューゲーム時に必要なスイッチをONにする (修正版)
//-------------------------------------------------------------------------
Scene_Recollection.setRecollectionSwitches = async function() {
    console.log("Starting sequential switch merging for recollection...");
    const finalMergedSwitches = new Game_Switches();
    const maxSaveFiles = DataManager.maxSavefiles();
    const events = rngdRecollectionModeMZSettings["recollectionEvents"];
    const relevantSwitchIds = new Set();

    if (events && Array.isArray(events)) {
        events.forEach(recoEvent => {
            if (recoEvent) {
                const switchId = Number(recoEvent.unlockSwitch);
                if (switchId > 0) {
                    relevantSwitchIds.add(switchId);
                }
            }
        });
    }
    if (relevantSwitchIds.size === 0) {
        console.log("No relevant recollection switches defined.");
        return finalMergedSwitches;
    }
    console.log("Merging recollection switches for IDs:", Array.from(relevantSwitchIds));

    for (let i = 1; i <= maxSaveFiles; i++) {
        try {
            const switchesFromSave = await DataManager.loadGameSwitch(i); // isSwitchInitialize 引数は不要

            // ★★★ null チェックを追加 ★★★
            if (switchesFromSave) {
                console.log(`Checking switches in save file ${i}...`);
                relevantSwitchIds.forEach(switchId => {
                    if (switchesFromSave.value(switchId) === true) {
                        if (!finalMergedSwitches.value(switchId)) {
                            console.log(`  -> Found switch ${switchId} ON in save ${i}. Merging to ON.`);
                            finalMergedSwitches.setValue(switchId, true);
                        }
                    }
                });
            }
            // else { // null の場合はスキップ (loadGameSwitch側でログが出るはず) }
        } catch (error) {
             // loadGameSwitch 内で catch されなかった予期せぬエラーの場合
             console.error(`Error processing switches for save file ${i}:`, error);
        }
    }
    console.log("Sequential switch merging complete. Final merged state:", finalMergedSwitches._data);
    return finalMergedSwitches;
}; 


//-----------------------------------------------------------------------------
// ◆ Window関数
//-----------------------------------------------------------------------------

//=========================================================================
// ■ Window_RecollectionCommand
//=========================================================================
// 回想モードかCGモードを選択するウィンドウです
//=========================================================================
function Window_RecollectionCommand() {
    this.initialize(...arguments);
}

Window_RecollectionCommand.prototype = Object.create(Window_Command.prototype);
Window_RecollectionCommand.prototype.constructor = Window_RecollectionCommand;

Window_RecollectionCommand.prototype.initialize = function(rect) {
    Window_Command.prototype.initialize.call(this, rect);
};

Window_RecollectionCommand.prototype.makeCommandList = function() {
    Window_Command.prototype.makeCommandList.call(this);
    this.addCommand(rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowSelectReco"], "select_recollection");
    this.addCommand(rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowSelectCg"], "select_cg");
    this.addCommand(rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowBackTitle"], "select_back_title");
};

//=========================================================================
// ■ Window_RecollectionList
//=========================================================================
// 回想またはCGを選択するウィンドウです
//=========================================================================
function Window_RecList() {
    this.initialize(...arguments);
}

Window_RecList.prototype = Object.create(Window_Selectable.prototype);
Window_RecList.prototype.constructor = Window_RecList;

//-------------------------------------------------------------------------
// ● 初期化処理
//-------------------------------------------------------------------------
Window_RecList.prototype.initialize = function(rect) {
    Window_Selectable.prototype.initialize.call(this, rect);
    // this.windowWidth = width;
    // this.windowHeight = height;
    // this.select(0);
    this._formationMode = false;

};

Window_RecList.prototype.maxItems = function() {
    //return rngdRecollectionModeMZSettings["recollectionEvents"].length;
    return recollectionEvents.length;
};

Window_RecList.prototype.itemHeight = function() {
    return (this.height - this.itemPadding()+10) / rngdRecollectionModeMZSettings["recModeList"]["recModeListItemRow"];
};

Window_RecList.prototype.maxPageItems = function() {
    const itemsCount = rngdRecollectionModeMZSettings["recModeList"]["recModeListItemRow"] * rngdRecollectionModeMZSettings["recModeList"]["recModeListItemRow"];
    return itemsCount;
};

Window_RecList.prototype.maxCols = function() {
    return rngdRecollectionModeMZSettings["recModeList"]["recModeListItemColumn"];
};

Window_RecList.prototype.maxPageRows = function() {
    const pageHeight = this.height;// - this.padding * 2;
    return Math.floor(pageHeight / this.itemHeight());
};

// Window_RecList.prototype.drawItem メソッドの説明文描画部分を以下に置き換えてください
// 元のコードの「// 説明文の描画 (設定で有効な場合)」以降を削除し、この部分に差し替えます

// Window_RecList.prototype.drawItem メソッドの説明文描画部分を以下に置き換えてください
// 元のコードの「// 説明文の描画 (設定で有効な場合)」以降を削除し、この部分に差し替えます

// Window_RecList.prototype.drawItem メソッドの説明文描画部分を以下に置き換えてください
// 元のコードの「// 説明文の描画 (設定で有効な場合)」以降を削除し、この部分に差し替えます

Window_RecList.prototype.drawItem = function(index) {
    const event = rngdRecollectionModeMZSettings["recollectionEvents"][index];
    if (!event) return;
    console.log("rngdRecollectionSharedSwitches", rngdRecollectionSharedSwitches);

    const rect = this.itemRect(index);
    let isUnlocked = false;
    const scene = SceneManager._scene;

    const unlockSwitchId = event.unlockSwitch;

    if (unlockSwitchId == 0 || unlockSwitchId == null) {
        isUnlocked = true;
        console.log("isUnlocked == 0");
    } else {
        console.log(shareSaveSwitches);
        isUnlocked = rngdRecollectionSharedSwitches.value(unlockSwitchId);
        console.log(`Draw Check (Shared Global Var): Switch ${unlockSwitchId} is ${isUnlocked}`);
    }

    const defaultLockedThumb = rngdRecollectionModeMZSettings["recModeList"]["recModeListNeverWatchPictureName"];
    const defaultLockedDesc = rngdRecollectionModeMZSettings["recModeList"]["recModeListNeverWatchTextName"];

    const thumbnail = isUnlocked
        ? event.thumbnail
        : event.lockedThumbnail || defaultLockedThumb;

    const description = isUnlocked
        ? event.description
        : event.lockedDescription || defaultLockedDesc;

    this.contents.clearRect(rect.x, rect.y, rect.width, rect.height);

    // サムネイル画像の描画
    if (thumbnail) {
        const thumbBitmap = ImageManager.loadPicture(thumbnail);
        thumbBitmap.addLoadListener(() => {
            if (!thumbBitmap || !thumbBitmap.isReady() || thumbBitmap.width <= 0 || thumbBitmap.height <= 0) {
                return;
            }
    
            const sw = thumbBitmap.width;
            const sh = thumbBitmap.height;
            const areaX = rect.x;
            const areaY = rect.y;
            const areaWidth = rect.width;
            const areaHeight = rect.height;
    
            const scaleX = areaWidth / sw;
            const scaleY = areaHeight / sh;
            const scale = Math.min(scaleX, scaleY);
    
            const drawWidth = sw * scale;
            const drawHeight = sh * scale;
    
            const dx = areaX + (areaWidth - drawWidth) / 2;
            const dy = areaY + (areaHeight - drawHeight) / 2;
    
            this.contents.blt(thumbBitmap, 0, 0, sw, sh, dx, dy, drawWidth, drawHeight);
        });
    } else {
        this.drawText("?", rect.x, rect.y, rect.width, rect.height, 'center');
    }

    // ========================================
    // 説明文の描画（改行対応・下端基準）
    // ========================================
    if (rngdRecollectionModeMZSettings["recModeList"]["recModeListIsDisplayText"] && description) {
        const areaX = rect.x;
        const areaY = rect.y;
        const areaWidth = rect.width;
        const areaHeight = rect.height;
        const textPadding = 4;
        const drawableWidth = areaWidth - textPadding * 2;

        if (!description || description.length === 0) {
            return;
        }

        this.resetFontSettings();
        this.changePaintOpacity(true);

        // 制御文字の検出と処理
        let useVerticalCenter = false;
        let textToProcess = description;

        if (textToProcess.startsWith('\\vc') || textToProcess.startsWith('\\VC')) {
            useVerticalCenter = true;
            textToProcess = textToProcess.slice(3);
        }

        // ★★★ 改行文字の変換: \\n（文字列）を実際の改行に変換 ★★★
        textToProcess = textToProcess.replace(/\\n/g, '\n');

        // ★★★ 1行目から制御文字を抽出 ★★★
        const lines = textToProcess.split('\n');
        let inheritedAlign = 'left';
        let inheritedFormatting = '';
        
        // 1行目の制御文字を解析
        if (lines.length > 0) {
            let firstLine = lines[0];
            let originalFirstLine = firstLine; // 元の1行目を保持
            
            // 揃え制御文字を抽出（継承用・除去する）
            if (firstLine.startsWith('\\ac') || firstLine.startsWith('\\AC')) {
                inheritedAlign = 'center';
                firstLine = firstLine.slice(3);
            } else if (firstLine.startsWith('\\ar') || firstLine.startsWith('\\AR')) {
                inheritedAlign = 'right';
                firstLine = firstLine.slice(3);
            } else if (firstLine.startsWith('\\al') || firstLine.startsWith('\\AL')) {
                inheritedAlign = 'left';
                firstLine = firstLine.slice(3);
            }
            
            // フォントサイズなどの制御文字を抽出（継承用・1行目には残す）
            const formatMatch = firstLine.match(/^((?:\\FS\[\d+\]|\\C\[\d+\])+)/);
            if (formatMatch) {
                inheritedFormatting = formatMatch[1];
                // ★重要: 1行目はフォーマット制御文字を残したままにする
            }
            
            // 1行目は揃え制御文字のみ除去して戻す
            lines[0] = firstLine;
        }

        // 各行の処理（1行目の制御文字を継承）
        const processedLinesInfo = lines.map((line, index) => {
            let align = inheritedAlign; // 1行目の揃えを継承
            let text = line;
            
            // 2行目以降の処理
            if (index > 0) {
                // 各行独自の揃え制御文字をチェック
                if (text.startsWith('\\ac') || text.startsWith('\\AC')) {
                    align = 'center';
                    text = text.slice(3);
                } else if (text.startsWith('\\ar') || text.startsWith('\\AR')) {
                    align = 'right';
                    text = text.slice(3);
                } else if (text.startsWith('\\al') || text.startsWith('\\AL')) {
                    align = 'left';
                    text = text.slice(3);
                }
                
                // 各行独自のフォーマット制御文字がなければ、1行目のを継承
                if (!text.match(/^(?:\\FS\[\d+\]|\\C\[\d+\])/)) {
                    text = inheritedFormatting + text;
                }
            }
            
            return { text: text, align: align };
        });

        // 全体の高さを計算
        let totalTextHeight = 0;
        const lineHeights = [];
        processedLinesInfo.forEach(lineInfo => {
            const lineText = lineInfo.text;
            if (lineText && lineText.length > 0) {
                const textSize = this.textSizeEx(lineText);
                lineHeights.push(textSize.height);
                totalTextHeight += textSize.height;
            } else {
                lineHeights.push(0);
            }
        });

        if (totalTextHeight === 0) {
            return;
        }

        // ★★★ 重要: 下端を基準に開始Y座標を計算 ★★★
        // 項目の下端から全体の高さ分を引く
        const startY = areaY + areaHeight - textPadding - totalTextHeight;

        // 各行を描画
        let currentY = startY;
        processedLinesInfo.forEach((lineInfo, idx) => {
            const lineText = lineInfo.text;
            const align = lineInfo.align;
            const lineHeight = lineHeights[idx];

            if (lineHeight === 0) {
                return; // 空行はスキップ
            }

            const textSize = this.textSizeEx(lineText);
            const lineWidth = textSize.width;

            let drawX = areaX + textPadding;
            if (align === 'center') {
                drawX = areaX + textPadding + Math.max(0, (drawableWidth - lineWidth) / 2);
            } else if (align === 'right') {
                drawX = areaX + textPadding + Math.max(0, drawableWidth - lineWidth);
            }

            this.drawTextEx(lineText, drawX, currentY - 8, drawableWidth);
            currentY += lineHeight;
        });
    }
};

function Window_Description() {
    this.initialize(...arguments);
}

Window_Description.prototype = Object.create(Window_Base.prototype);
Window_Description.prototype.constructor = Window_Description;

Window_Description.prototype.initialize = function(rect) {
    Window_Base.prototype.initialize.call(this, rect);
    this._text = '';
};

Window_Description.prototype.setText = function(text) {
    if (this._text !== text) {
        this._text = text;
        this.refresh();
    }
};

Window_Description.prototype.refresh = function() {
    this.contents.clear();
    this.drawTextEx(this._text, 0, 0);
};




(function(){

//-----------------------------------------------------------------------------
// ◆ 組み込み関数Fix
//-----------------------------------------------------------------------------

Window_Base.prototype.drawRecollection = function(bmp_name, x, y, width, height, dx, dy) {
    let bmp = ImageManager.loadPicture(bmp_name);

    let _width = width;
    let _height = height;
    if(_width > bmp.width) {
        _width = bmp.width - 1;
    }

    if(_height > bmp.height) {
        _height = bmp.height - 1;
    }
    const bmpObj = {
        bmp: bmp,
        x: x,
        y: y,
        width: _width,
        height: _height,
        dx: dx,
        dy: dy
    };
    this.contents.blt(bmpObj.bmp, bmpObj.x, bmpObj.y, bmpObj.width, bmpObj.height, bmpObj.dx, bmpObj.dy);
    // bmp.addLoadListener(this.drawRecollectionLoaded.bind(this, bmpObj))

};

let Window_TitleCommand_makeCommandList =
    Window_TitleCommand.prototype.makeCommandList;

Window_TitleCommand.prototype.makeCommandList = function() {
    Window_TitleCommand_makeCommandList.call(this);
    this.clearCommandList();
    this.addCommand(TextManager.newGame,   'newGame');
    this.addCommand(TextManager.continue_, 'continue', this.isContinueEnabled());
    this.addCommand(rngdRecollectionModeMZSettings["recModeSelectWindow"]["recModeSelectWindowRecoTitle"], 'recollection');
    this.addCommand(TextManager.options,   'options');
};
Scene_Title.prototype.commandRecollection = function() {
    SceneManager.push(Scene_Recollection);
};

let Scene_Title_createCommandWindow = Scene_Title.prototype.createCommandWindow;
Scene_Title.prototype.createCommandWindow = function() {
    Scene_Title_createCommandWindow.call(this);
    this._commandWindow.setHandler('recollection', this.commandRecollection.bind(this));
};

const _Scene_Title_start = Scene_Title.prototype.start;
Scene_Title.prototype.start = function() {
    _Scene_Title_start.call(this); // 元の処理を先に実行

    // 回想スイッチ共有が有効な場合のみ、まだロードされていなければ実行
    if (!rngdRecollectionSwitchesLoaded) {
        console.log("Scene_Title.start: Starting async recollection switch merge...");
        rngdRecollectionSwitchesLoaded = true; // 処理開始フラグ

        // 非同期でスイッチマージを開始
        (async () => {
            try {
                const mergedSwitches = await Scene_Recollection.setRecollectionSwitches();
                // 結果を専用変数に格納 (エラー時は空に)
                rngdRecollectionSharedSwitches = mergedSwitches || new Game_Switches();

                // --- ここからログ出力処理 ---
                const onSwitchIds = []; // ONになっているスイッチIDを格納する配列
                let onSwitchCount = 0;
                // _data 配列が存在するかチェック (安全のため)
                if (rngdRecollectionSharedSwitches && rngdRecollectionSharedSwitches._data) {
                    // スイッチID 1 から配列の最後までチェック
                    for (let i = 1; i < rngdRecollectionSharedSwitches._data.length; i++) {
                        if (rngdRecollectionSharedSwitches.value(i) === true) {
                            onSwitchIds.push(i); // ON の ID を配列に追加
                            onSwitchCount++;
                        }
                    }
                }
                // コンソールに分かりやすく出力
                console.log(`Scene_Title.start (async): Merge complete. rngdRecollectionSharedSwitches updated.`);
                console.log(` -> Total ${onSwitchCount} recollection switches ON:`, onSwitchIds);

                // 必要であれば、Game_Switches オブジェクト全体も出力 (デバッグ用)
                // console.log(" -> rngdRecollectionSharedSwitches object:", rngdRecollectionSharedSwitches);
                // --- ログ出力処理ここまで ---

            } catch (error) {
                console.error("Scene_Title.start (async): Error during recollection switch merge:", error);
                rngdRecollectionSharedSwitches = new Game_Switches(); // エラー時も空のオブジェクトを確保
            }
        })();
    } else if (shareSaveSwitches === true && rngdRecollectionSwitchesLoaded) {
         console.log("Scene_Title.start: Recollection switches already loaded/loading.");
    }
};

// タイトルに戻ってきたときにリロードフラグをリセットする処理 (任意)
// これにより、ゲームプレイ後にタイトルに戻ると再度マージ処理が走る
const _Scene_Title_create = Scene_Title.prototype.create;
Scene_Title.prototype.create = function() {
    rngdRecollectionSwitchesLoaded = false; // タイトル表示時にリセット
    _Scene_Title_create.call(this);
    console.log("Scene_Title.create: Recollection switches loaded flag reset.");
};

})();