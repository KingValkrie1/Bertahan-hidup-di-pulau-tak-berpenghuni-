/*:
 * @target MZ
 *
 * @command Select_hyoujou
 * @text 表情を選択
 * @desc 表情を選択
 *
 *
 * @arg id
 * @text 表情の選択
 * @desc 表情の選択
 * @default 0
 * @type select
 * @option ドヤ顔（口開け）
 * @value 0
 * 
 * @option ドヤ顔（閉じ口）
 * @value 1
 * 
 * @option ドヤ顔（への口）
 * @value 2
 * 
 * @option ジト目ニヤリ（への口）
 * @value 3
 * 
 * @option ジト目ニヤリ（閉じ口）
 * @value 4
 * 
 * @option 不機嫌（ワの口）
 * @value 5
 * 
 * @option 不機嫌（オの口）
 * @value 6
 * 
 * @option 不機嫌（ムムの口）
 * @value 7
 * 
 * @option 困り顔普通目（オの口）
 * @value 8
 * 
 * @option 困り顔普通目（ワの口）
 * @value 9
 * 
 * @option 困り顔普通目（ムムの口）
 * @value 10
 * 
 * @option 困り顔ジト目（オの口）
 * @value 11
 * 
 * @option 困り顔ジト目（ワの口）
 * @value 12
 * 
 * @option 困り顔ジト目（ムムの口）
 * @value 13
 * 
 * @option 困り顔ジト目ドヤ（への口）
 * @value 14
 * 
 * @option 不安顔そっぽ向き
 * @value 15
 * 
 * @option 驚き前向き
 * @value 16
 * 
 * @option 驚きカメラ向き
 * @value 17
 * 
 * @option 驚き下向き
 * @value 18
 * 
 * @option 怒り顔
 * @value 19
 * 
 * @option 笑顔（大口開け）
 * @value 20
 * 
 * @option 笑顔（閉じ口）
 * @value 21
 * 
 * @option 苦笑い（への口）
 * @value 22
 * 
 * @option 閉じ目ドヤ顔（閉じ口）
 * @value 23
 * 
 * @option 閉じ目ドヤ顔（への口）
 * @value 24
 * 
 * @option 閉じ目安心顔
 * @value 25
 * 
 * @option 閉じ目不安顔
 * @value 26
 * 
 * @option 閉じ目いやな顔（ワの口）
 * @value 27
 * 
 * @option 涙目（への口）
 * @value 28
 * 
 * @option 涙目（ムムの口）
 * @value 29
 * 
 * @option 涙目（ワの口）
 * @value 30
 * 
 * @option ぐるぐる目（ムムの口）
 * @value 31
 * 
 * @option ぐるぐる目（ヘの口）
 * @value 32
 * 
 * @option キョトン顔
 * @value 33
 * 
 * @option 困り眉ジト目ニヤリ
 * @value 34
 * 
 * @option 驚き目（ムムの口）
 * @value 35
 * 
 * @option 涙目（笑顔）
 * @value 36
 * 
 * @option ぼーっと
 * @value 37
 * 
 * @option 優しい笑顔
 * @value 38
 * 
 * @arg arm_id
 * @text 腕差分の選択
 * @desc 腕差分の選択
 * @default 0
 * @type select
 * @option 通常
 * @value 0
 * 
 * @option 頭を掻く
 * @value 1
 * 
 * @option ツッコミ
 * @value 2
 * 
 * @option 腕組み
 * @value 3
 * 
 * @option 体隠し
 * @value 4
 * 
 * @option 驚き
 * @value 5
 * 
 * @option 腰に両手を当てる
 * @value 6
 * 
 * @arg sekimen
 * @text 赤面するかの選択
 * @desc 赤面するかの選択
 * @type boolean
 * @default false
 * 
 * @arg ase
 * @text 汗をかくかの選択
 * @desc 汗をかくかの選択
 * @type boolean
 * @default false
 * 
 * @command Delete_tachie
 * @text 立ち絵を削除
 * @desc 立ち絵を削除
 * 
 * 
 * @param HyoujouID
 * @text 表情の識別番号を格納する変数
 * @desc 表情の識別番号を格納する変数
 * @default 0
 * @type variable
 * 
 * @param ArmID
 * @text 腕差分の識別番号を格納する変数
 * @desc 腕差分の識別番号を格納する変数
 * @default 0
 * @type variable
 * 
 * @param sekimenID
 * @text 赤面するかを格納するスイッチ
 * @desc 赤面するかを格納するスイッチ
 * @default 0
 * @type switch
 * 
 * @param aseID
 * @text 汗をかくかを格納するスイッチ
 * @desc 汗をかくかを格納するスイッチ
 * @default 0
 * @type switch
 * 
 * 
 * @param tachie_common_id
 * @text 立ち絵表示用コモンイベント
 * @desc 立ち絵表示用コモンイベント
 * @default 100
 * @type common_event
 * 
 * @param tachie_delete_common_id
 * @text 立ち絵削除用コモンイベント
 * @desc 立ち絵削除用コモンイベント
 * @default 100
 * @type common_event
 * 
 * 
 */



(() => {
    "use strict";

    const pluginName = document.currentScript.src.match(/^.*\/(.*).js$/)[1];
    const parameters = PluginManager.parameters(pluginName);

    const Hyoujou_id = Number(parameters["HyoujouID"])
    const Arm_id = Number(parameters["ArmID"])
    const sekimen_id = Number(parameters["sekimenID"])
    const ase_id = Number(parameters["aseID"])
    const common_id = Number(parameters["tachie_common_id"])
    const Delete_common_id = Number(parameters["tachie_delete_common_id"])
    
    const sPictures = JSON.parse(parameters["sPictures"] || "null");
	let sPictureLists = [];
	if (sPictures) {
		sPictures.forEach((elm) => {
			sPictureLists.push(JSON.parse(elm));
		});
	}

    PluginManager.registerCommand(pluginName, "Select_hyoujou", function (args) {
        const id = Number(args.id);
        const arm_id = Number(args.arm_id);
        const sekimen = args.sekimen;
        const ase = args.ase;

        if(sekimen == "true"){
            $gameSwitches.setValue(sekimen_id,true)
        }else{
            $gameSwitches.setValue(sekimen_id,false)
        }

        if(ase == "true"){
            $gameSwitches.setValue(ase_id,true)
        }else{
            $gameSwitches.setValue(ase_id,false)
        }

        $gameVariables.setValue(Hyoujou_id,id)
        $gameVariables.setValue(Arm_id,arm_id)
        
        this.setupChild($dataCommonEvents[common_id].list, 0)

        //const PictureImageName = id_check(id)

        //$gameScreen.showPicture(picture_id,PictureImageName,0,x,y,100,100,255,0)

        //showMessage.call( this, sekimen);
        

    });

    PluginManager.registerCommand(pluginName, "Delete_tachie", function (args) {
               
        this.setupChild($dataCommonEvents[Delete_common_id].list, 0)

    });

    

    function showMessage( messageText ) {
        $gameMessage.add( messageText ); // メッセージを設定して
        this.setWaitMode( 'message' ); // 入力待ち状態にします
    }

    function id_check(f_id){
        if(f_id>=sPictureLists.length){
            f_id = 0;
        }

        let hyoujou_id = 0;

        for(let i = 0;i<sPictureLists.length;i++){
            if(sPictureLists[i].id == f_id){
                hyoujou_id = i
                break;
            }
        }

        const PictureName = sPictureLists[hyoujou_id].imageName;

        return PictureName;
    }

})();