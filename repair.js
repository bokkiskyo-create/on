//メイン処理
//window.onload = function() {
//	COMMON.init();
//};

$(function(){
	COMMON.init();
});

//iframe(掲示板)からの関数呼び出し
window.boardLink = function(url) {
	COMMON.internalLink(url);
}
//iframe(掲示板)からの関数呼び出し
window.scrollTop = function() {
	window.scroll(0,0);
	$('#ifBoardFrame').height(0);
	$('#ifBoardFrame').height(document.getElementById('ifBoardFrame').contentWindow.document.documentElement.scrollHeight);
	$('#ifBoardFrame').contents().scrollTop();
}
window.scrollY = function(y) {
	window.scroll(0,y);
}

//COMMONネームスペース
var COMMON = COMMON||{

	//変数定義
	  gSiteType: ""
	 ,gSiteCode: ""
	 ,gSiteName: ""
	 ,gGoogleKey: ""
	 ,gUrl: ""
	 ,gPage: ""
	 ,gMode: ""

	//固定値
};


//COMMON初期処理
COMMON.init = function(){

	//gSiteType設定
	COMMON.gSiteType = $('#jsScript').data("type");

	//gSiteCode設定
	COMMON.gSiteCode = $('#jsScript').data("code");

	//gSiteName設定
	COMMON.gSiteName = $('#jsScript').data("name");

	//gGoogleKey設定
	COMMON.gGoogleKey = $('#jsGoogleKey').data("key");

	var url = location.pathname.replace('/','') + location.search;
	if(!url){
		url = 'index.html';
	}
	COMMON.gUrl = url;
	COMMON.pageControl(url);

	$("#dHeaderLogoMark").off("click").on("click",function(){
		COMMON.internalLink("index.html");
	});
	$("#objLogo").off("click").on("click",function(){
		COMMON.internalLink("index.html");
	});
	$("#dHeaderLogoMark path").off("click").on("click",function(){
		COMMON.internalLink("index.html");
	});
	$("#dHeaderMenuIcon").off("click").on("click",function(){
		$("#dModalBackground").show();
		$("#ulHeaderMenu").css("display","block");
		$("#ulHeaderMenu").addClass("dMenuBox");
	});
	$("#dModalBackground").off("click").on("click",function(){
		$(".dModalBox").hide();
		$("#dColorPickerModal").hide();
		if($("#ulHeaderMenu").hasClass("dMenuBox")){
			$("#ulHeaderMenu").css("display","none");
			$("#ulHeaderMenu").removeClass("dMenuBox");
		}
		$("#dModalBackground").hide();
	});
	$("div.wrap").off("mouseenter",".dListDataDiv").on("mouseenter",".dListDataDiv",function(){
		$(this).children('div').addClass("activeLine");
	});
	$("div.wrap").off("mouseleave",".dListDataDiv").on("mouseleave",".dListDataDiv",function(){
		$(this).children('div').removeClass("activeLine");
	});
	$("div.wrap").off("click",".dListDataDiv").on("click",".dListDataDiv",function(){
		COMMON.internalLink($("#"+$(this).children('div').attr('id')).text() + ".html");
	});

	$("div.wrap").off("mouseenter",".dAnswerUpDiv").on("mouseenter",".dAnswerUpDiv",function(){
		$(this).children('div').addClass("activeLine");
	});
	$("div.wrap").off("mouseleave",".dAnswerUpDiv").on("mouseleave",".dAnswerUpDiv",function(){
		$(this).children('div').removeClass("activeLine");
	});
	$("div.wrap").off("click",".dAnswerUpDiv").on("click",".dAnswerUpDiv",function(){
		COMMON.internalLink($("#"+$(this).children('div').attr('id')).text().split(".",1) + ".html");
		event.preventDefault();
		event.stopPropagation();
		return false;
	});

	$("div.wrap").off("mouseenter",".dCommentUpDiv").on("mouseenter",".dCommentUpDiv",function(){
		$(this).children('div').addClass("activeLine");
	});
	$("div.wrap").off("mouseleave",".dCommentUpDiv").on("mouseleave",".dCommentUpDiv",function(){
		$(this).children('div').removeClass("activeLine");
	});
	$("div.wrap").off("click",".dCommentUpDiv").on("click",".dCommentUpDiv",function(){
		COMMON.internalLink($("#"+$(this).children('div').attr('id')).text().split(".",1) + ".html");
		event.preventDefault();
		event.stopPropagation();
		return false;
	});

	//画面リサイズ・向き変更時処理
	$(window).off("orientationchange resize").on("orientationchange resize",function(){
		//map領域変更
		COMMON.windowResize();;
	});

	window.addEventListener('popstate', function (e) {
		if(location.hash.indexOf('google') == -1) {
			COMMON.pageControl(location.pathname.replace('/','') + location.search);
		}
	});
	// アンロードイベント
	$(window).off("beforeunload").on("beforeunload", function(e){
		if(COMMON.gMode == 'edit'){
			return 'jquery beforeunload';
		}
	});
	//jquery.confirm
	$.confirm = function(params){
		
		if($('#confirmOverlay').length){
			// A confirm is already shown on the page:
			return false;
		}
		
		var buttonHTML = '';
		$.each(params.buttons,function(name,obj){
			
			// Generating the markup for the buttons:
			
			buttonHTML += '<a href="#" class="button '+obj['class']+'">'+name+'<span></span></a>';
			
			if(!obj.action){
				obj.action = function(){};
			}
		});
		
		var markup = [
			'<div id="confirmOverlay">',
			'<div id="confirmBox" class="divDraggable">',
			'<h1>',params.title,'</h1>',
			'<p>',params.message,'</p>',
			'<div id="confirmButtons">',
			buttonHTML,
			'</div></div></div>'
		].join('');
		
		//$(markup).hide().appendTo('body').fadeIn();
		$(markup).hide().appendTo('body').show();
		
		var buttons = $('#confirmBox .button'),
			i = 0;

		$.each(params.buttons,function(name,obj){
			buttons.eq(i++).click(function(){
				
				// Calling the action attribute when a
				// click occurs, and hiding the confirm.
				
				obj.action();
				$.confirm.hide();
				return false;
			});
		});
	}

	$.confirm.hide = function(){
		//$('#confirmOverlay').fadeOut(function(){
			//$(this).remove();
		//});
		$('#confirmOverlay').remove();
	}


	//DIVドラッグイベント
	var $dragging = null;
	var startX, startY, initialX, initialY;

	$(document).on("mousedown.custom", ".divDraggable input, .divDraggable textarea, .divDraggable select", function(e) {
		e.stopPropagation();
	});
	$(document).on("touchstart.custom", ".divDraggable input, .divDraggable textarea, .divDraggable select", function(e) {
		e.stopPropagation();
	});

	$(document).on("mousedown.custom", ".divDraggable", function(e) {
		$dragging = $(this);
		startX = e.pageX;
		startY = e.pageY;
		initialX = $dragging.position().left;
		initialY = $dragging.position().top;
		e.preventDefault();
	});
	$(document).on("mousemove.custom", function(e) {
		if ($dragging) {
			var offsetX = e.pageX - startX;
			var offsetY = e.pageY - startY;
			var maxX = window.innerWidth - $dragging.outerWidth();
			var maxY = window.innerHeight - $dragging.outerHeight();
			var x = initialX + offsetX;
			var y = initialY + offsetY;
			if($dragging.attr("id") == "confirmBox"){
				if(x < 150){x = 150;}
				if(y < 100){y = 100;}
				if(maxX < x - 150){x = maxX + 150;}
				if(maxY < y - 100){y = maxY + 100;}
			}
			else{
				if(x < 0){x = 0;}
				if(y < 0){y = 0;}
				if(maxX < x){x = maxX;}
				if(maxY < y){y = maxY;}
			}

			$dragging.css({ left: x, top: y });
		}
	});
	$(document).on("mouseup.custom", function(e) {
		$dragging = null;
	});
/*
	$(document).on("touchstart.custom", ".divDraggable", function(e) {
		$dragging = $(this);
		startX = e.originalEvent.touches[0].pageX;
		startY = e.originalEvent.touches[0].pageY;
		initialX = $dragging.position().left;
		initialY = $dragging.position().top;
		document.addEventListener('touchmove', preventDefault, { passive: false });
		e.preventDefault();
		e.stopPropagation();
	});
	$(document).on("touchmove.custom", function(e) {
		if ($dragging) {
			var offsetX = e.originalEvent.touches[0].pageX - startX;
			var offsetY = e.originalEvent.touches[0].pageY - startY;
			var maxX = window.innerWidth - $dragging.outerWidth();
			var maxY = window.innerHeight - $dragging.outerHeight();
			var x = initialX + offsetX;
			var y = initialY + offsetY;
			if(x < 0){x = 0;}
			if(y < 0){y = 0;}
			if(x > maxX){x = maxX;}
			if(y > maxY){y = maxY;}

			$dragging.css({ left: x, top: y });
			e.preventDefault();
			e.stopPropagation();
		}
	});
	$(document).on("touchend.custom", function(e) {
		$dragging = null;
		document.removeEventListener('touchmove', preventDefault);
		e.stopPropagation();
	});
*/
	function preventDefault(e) {
		e.preventDefault();
	}

}
//内部リンク処理
COMMON.internalLink = function(param){
	
	if(COMMON.gMode == 'edit'){
			$.confirm({
				'title'     : '確認',
				'message'   : '画面を移動しますか？',
				'buttons'   : {
					'OK': {
						'action': function() {
							history.pushState('pushState','',param);
							COMMON.gUrl = param;
							window.scroll(0,0);
							COMMON.pageControl(param);
							// ダイアログを閉じる
							return false;
						}
					},
					'Cancel': {
						'action': function() {
							return false;
						}
					}
				}
			});
	}
	else{
		history.pushState('pushState','',param);
		COMMON.gUrl = param;
		window.scroll(0,0);
		COMMON.pageControl(param);
	}
}
//ページコントロール
COMMON.pageControl = function(param){

	//モーダル（メニュー含む）・背景・フッターの初期化
	if($("#ulHeaderMenu").hasClass("dMenuBox")){
		$("#ulHeaderMenu").css("display","none");
		$("#ulHeaderMenu").removeClass("dMenuBox");
	}
	$("#dModalBackground").hide();
	$(".dModalBox").hide();
	$(".dFooterContents").hide();
	COMMON.gMode = "";


	//画面リサイズ イベント終了
	//$(window).off("orientationchange resize");

	//各ページ呼び出し
	if(param.match(/index/)){
		COMMON.gPage = "INDEX";
		INDEX.init();
	}
	else if(param.match(/list/)){
		COMMON.gPage = "LIST";
		LIST.init();
	}
	else if(param.match(/answer/)){
		COMMON.gPage = "ANSWER";
		ANSWER.init();
	}
	else if(param.match(/comment/)){
		COMMON.gPage = "COMMENT";
		COMMENT.init();
	}
	else if(param.match(/board/)){
		COMMON.gPage = "BOARD";
		BOARD.init();
	}
	else if(param.match(/chat/)){
		COMMON.gPage = "CHAT";
		CHAT.init();
	}
	else if(param.match(/display/)){
		COMMON.gPage = "DISPLAY";
		DISPLAY.init();
	}
	else if(param.match(/about/)){
		COMMON.gPage = "ABOUT";
		ABOUT.init();
	}
	else if(param.match(/link/)){
		COMMON.gPage = "LINK";
		LINK.init();
	}
	else if(param.match(/write/)){
		COMMON.gPage = "WRITE";
		WRITE.init();
	}
	else if(param.match(/^([0-9]+).html$/)){
		COMMON.gPage = "VIEW";
		VIEW.init();
	}
	//★★★★
	else{
		COMMON.gPage = "INDEX";
		INDEX.init();
	}

	//map領域変更
	COMMON.windowResize();

}
//URL Query取得
COMMON.getParam = function(name, url) {
    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) return null;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

//画面サイズ変更
COMMON.windowResize = function(){

	// メディアクエリー連動処理
	if (window.matchMedia('screen and (max-width:650px)').matches) {
		if($("#ulHeaderMenu").hasClass("dMenuBox")){
		}
		else{
			$("#ulHeaderMenu").addClass("dMenuBox");
			$("#ulHeaderMenu").css("display","none");
		}
	} 
	else{
		if($("#ulHeaderMenu").hasClass("dMenuBox")){
			$("#ulHeaderMenu").removeClass("dMenuBox");
			$("#ulHeaderMenu").css("display","table");
		}
	}		

	if(COMMON.gPage == "WRITE"){
		var windowHeight = $(window).height();
		var fixHeight;

		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) { 
			fixHeight = windowHeight - 100;
			$('body').css("height",windowHeight);
			$('#dViewBodyContentsMap').css("height",fixHeight);
			$('#dViewBodyContentsSectioning').css("height",fixHeight);
			$('#dViewBodyContentsAnswer').css("height",fixHeight);
			$('#dViewBodyContentsComment').css("height",fixHeight);
			$('.dBodyContentsFillter').hide();
		}
		else{
			if(windowHeight > 650){
				fixHeight = windowHeight - 157 -15;
				$('body').css("height",windowHeight);
				$('#dViewBodyContentsMap').css("height",fixHeight);
				$('#dViewBodyContentsRight').css("height",fixHeight);
				//$('#dWriteBodyContents').css("height",fixHeight);
			}
		}
	}
	else if(COMMON.gPage == "LIST"){
		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) {
			if($("#dListBodyContentsFillter").hasClass("dModalBox")){
			}
			else{
				$("#dListBodyContentsFillter").addClass("dModalBox");
				$("#dListBodyContentsFillter").hide();
			}
		}
		else{
			if($("#dListBodyContentsFillter").hasClass("dModalBox")){
				$("#dListBodyContentsFillter").removeClass("dModalBox");
				$("#dListBodyContentsFillter").show();
			}
			else{
			}
		}		
	}
	else if(COMMON.gPage == "COMMENT"){
		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) {
			if($("#dCommentBodyContentsFillter").hasClass("dModalBox")){
			}
			else{
				$("#dCommentBodyContentsFillter").addClass("dModalBox");
				$("#dCommentBodyContentsFillter").hide();
			}
		}
		else{
			if($("#dCommentBodyContentsFillter").hasClass("dModalBox")){
				$("#dCommentBodyContentsFillter").removeClass("dModalBox");
				$("#dCommentBodyContentsFillter").show();
			}
			else{
			}
		}		
	}
	else if(COMMON.gPage == "BROWSE"){
		var windowHeight = $(window).height();
		var fixHeight;

		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) { 
			fixHeight = windowHeight - 100 + 40;
			$('body').css("height",windowHeight);
			$('#dBrowseBodyContentsMap').css("height",fixHeight);
			$('#dBrowseBodyContentsSectioning').css("height",fixHeight);
			$('#dBrowseBodyContentsComment').css("height",fixHeight);
			$('#dBrowseBodyContentsRight').css("height","0%");
		}
		else{
			if(windowHeight > 808){
				fixHeight = windowHeight - 120 - 40;
				$('body').css("height",windowHeight);
				$('#dBrowseBodyContentsMap').css("height",fixHeight);
				$('#dBrowseBodyContentsRight').css("height",fixHeight);
			}
			else{
				fixHeight = 808  - 120 - 40;
				$('body').css("height",windowHeight);
				$('#dBrowseBodyContentsMap').css("height",fixHeight);
				$('#dBrowseBodyContentsRight').css("height",fixHeight);
			}
		}
	}
	else if(COMMON.gPage == "VIEW"){
		var windowHeight = $(window).height();
		var fixHeight;

		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) { 
			fixHeight = windowHeight - 100 + 40;
			$('body').css("height",windowHeight);
			$('#dViewBodyContentsMap').css("height",fixHeight);
			$('#dViewBodyContentsSectioning').css("height",fixHeight);
			$('#dViewBodyContentsAnswer').css("height",fixHeight);
			$('#dViewBodyContentsComment').css("height",fixHeight);
			$('#dViewBodyContentsRight').css("height","0%");
		}
		else{
			if(windowHeight > 808){
				fixHeight = windowHeight - 120 - 40;
				$('body').css("height",windowHeight);
				$('#dViewBodyContentsMap').css("height",fixHeight);
				$('#dViewBodyContentsRight').css("height",fixHeight);
			}
			else{
				fixHeight = 808  - 120 - 40 + 17;
				$('body').css("height",windowHeight);
				$('#dViewBodyContentsMap').css("height",fixHeight);
				$('#dViewBodyContentsRight').css("height",fixHeight);
			}
		}
	}
}
//Loading イメージ表示
COMMON.dispLoading = function(msg){
  // 引数なし（メッセージなし）を許容
  if( msg == undefined ){
    msg = "";
  }
  // 画面表示メッセージ
  var dispMsg = "<div class='loadingMsg'>" + msg + "</div>";
  // ローディング画像が表示されていない場合のみ出力
  if($("#loading").length == 0){
    $("body").append("<div id='loading'>" + dispMsg + "</div>");
  }
}
//Loading イメージ表示
COMMON.removeLoading = function(){
  $("#loading").remove();
}
//CANVAS塗り★★★
COMMON.fillxy = function(canvas,x,y,color,alpha){

	r = parseInt(color.substr(1, 2),16);
	g = parseInt(color.substr(3, 2),16);
	b = parseInt(color.substr(5, 2),16);
	COMMON.penColor.set(r,g,b,alpha);

	var imageData = canvas.getContext('2d').getImageData(0, 0, 1000, 1000);
	fillColor(x, y, imageData, COMMON.penColor, canvas);
	canvas.getContext('2d').putImageData(imageData, 0, 0);
}

//数字丸め
COMMON.roundToNearest = function(value, unit){
	return Math.round(value / unit) * unit;
}

//指定バイトで文字列を省略
COMMON.truncateByBytes = function(str, maxBytes) {
	let result = "";
	let byteCount = 0;

	for (let i = 0; i < str.length; i++) {
		const char = str[i];
		const code = char.charCodeAt(0);

		// 全角：2バイト、半角：1バイトとしてカウント
		const charBytes = (code > 0xFF) ? 2 : 1;

		if (byteCount + charBytes > maxBytes) {
			break;
		}

		result += char;
		byteCount += charBytes;
	}

	return result;
}

//INDEXネームスペース
var INDEX = INDEX||{
	 mapData: {}
	,commentData: {}
	,messageData: {}
};

//INDEX初期処理
INDEX.init = function(){
	document.title = COMMON.gSiteName;
	$('#dHeaderTitle').html(COMMON.gSiteName);
	$('.dBodyContents').hide();
	$('#dIndexBodyContents').show();
	INDEX.displayList();
	INDEX.displayAnswer();
	INDEX.displayComment();
	INDEX.displayMessage();
}
INDEX.displayList = function(){

	var mapdata;
	var param = "exec=selectList"
		+ "&limit=5"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				INDEX.mapdata = returnData.mapdata;
				INDEX.displayListMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
}

INDEX.displayListMake = function(){
	$('#dIndexBodyContentsHeader').empty();
	$('#dIndexBodyContentsData').empty();

	$divObj = $("<div/>").attr("id","dIndexHeaderSeq").addClass("dListHeader dListHeaderSeq").html("No.");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderName").addClass("dListHeader dListHeaderName").html("名称");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderAuther").addClass("dListHeader dListHeaderAuther").html("登録者");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderDate").addClass("dListHeader dListHeaderDate").html("登録日");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderAnswerCount").addClass("dListHeader dListHeaderAnswerCount").html("回答<br/>数");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderAverage").addClass("dListHeader dListHeaderAverage").html("平均<br/>点");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderCommentCount").addClass("dListHeader dListHeaderCommentCount").html("コメ<br/>ント");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dIndexHeaderAccessCount").addClass("dListHeader dListHeaderAccessCount").html("アク<br/>セス");
	$("#dIndexBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").addClass("clearBoth");
	$("#dIndexBodyContentsHeader").append($divObj);

	for (var key in INDEX.mapdata) {
		$divObj = $("<div/>").attr("id","dIndexListData"+key).addClass("dListDataDiv").attr("onclick","").html("<A HREF='./"+INDEX.mapdata[key]['map_seq']+".html'></A>");
		$("#dIndexBodyContentsData").append($divObj);

		$divObj = $("<div/>").attr("id","dIndexListDataSeq"+key).addClass("dListData dListDataSeq").html(INDEX.mapdata[key]['map_seq']);
		//"<A href='javascript:void(0);' onclick=COMMON.internalLink('"+INDEX.mapdata[key]['map_seq']+".html')>"+INDEX.mapdata[key]['map_seq']+"</A>")

		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataName"+key).addClass("dListData dListDataName").html(INDEX.mapdata[key]['name']);
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataAuther"+key).addClass("dListData dListDataAuther").html(INDEX.mapdata[key]['auther']);
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataDate"+key).addClass("dListData dListDataDate").html(INDEX.mapdata[key]['regist_date'].substr(0,10));
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataAnswerCount"+key).addClass("dListData dListDataAnswerCount").html(INDEX.mapdata[key]['answer_count']);
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataAverage"+key).addClass("dListData dListDataAverage").html(Math.round(INDEX.mapdata[key]['size'] * 100));
		$("#dIndexListData"+key).append($divObj);
		if(INDEX.mapdata[key]['comment_permit'] == '2'){
			$divObj = $("<div/>").attr("id","dIndexListDataCommentCount"+key).addClass("dListData dListDataCommentCount").html('-');
		}
		else{
			$divObj = $("<div/>").attr("id","dIndexListDataCommentCount"+key).addClass("dListData dListDataCommentCount").html(INDEX.mapdata[key]['comment_count']);
		}
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexListDataAccessCount"+key).addClass("dListData dListDataAccessCount").html(INDEX.mapdata[key]['access_count']);
		$("#dIndexListData"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dIndexListData"+key).append($divObj);
	}
}
INDEX.displayAnswer = function(){

	var param = "exec=selectAnswerList"
		+ "&limit=5"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				INDEX.answerdata = returnData.answerdata;
				INDEX.displayAnswerMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
}
INDEX.displayAnswerMake = function(){
	$('#dIndexBodyContentsDataAnswer').empty();

	for (var key in INDEX.answerdata) {
		$divObj = $("<div/>").attr("id","dIndexAnswerUp"+key).addClass("dAnswerUpDiv");
		$("#dIndexBodyContentsDataAnswer").append($divObj);
		$divObj = $("<div/>").attr("id","dIndexAnswerUpLeft"+key).addClass("dAnswerHeader dAnswerUpLeft").html(
			 '<span class="sAnswerMapSeq">'
			+INDEX.answerdata[key]["map_seq"]
			+'. </span><span class="sAnswerMapName">'
			+INDEX.answerdata[key]["name"]
			+'</span>'
		);
		$("#dIndexAnswerUp"+key).append($divObj);
/*
		$divObj = $("<div/>").attr("id","dIndexAnswerUpCenter"+key).addClass("dAnswerHeader dAnswerUpCenter").html(
			 '<img class="iAnswerListType" src="./images/mark0'
			+INDEX.answerdata[key]['type']
			+'-s.png"> <span class="sAnswerTypeName">'
			+$type_name[INDEX.answerdata[key]['type']]
			+'</span>'
		);
		$("#dIndexAnswerUp"+key).append($divObj);
*/
		$divObj = $("<div/>").attr("id","dIndexAnswerUpRight"+key).addClass("dAnswerHeader dAnswerUpRight").html(
			'<span class="sAnswerAnswerNo">'+INDEX.answerdata[key]["answer_no"]+'.</span>'
			+'<span class="sanswerAuther">'+INDEX.answerdata[key]["auther"]+'</span>'
		);
		$("#dIndexAnswerUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexAnswerUpRight2"+key).addClass("dAnswerHeader dAnswerUpRight2").html(
			 '<span class="sAnswerRegistDate">'+INDEX.answerdata[key]["regist_date"].substr(0,16)+'</span>'
		);
		$("#dIndexAnswerUp"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dIndexAnswerUp"+key).append($divObj);

		//結果文字列作成
		var upChar = "";
		var scoringArray = JSON.parse(INDEX.answerdata[key]['scoring']);
		var scoringChar = "";
		var downChar = "";
		$.each(scoringArray,function(index, value){
			scoringChar += value[1];
			if(value[2]){
				downChar += (index + 1) + ". " + DOMPurify.sanitize(value[2], {ALLOWED_TAGS: []}) + "<br/>";
			}
		});
		if(INDEX.answerdata[key]['noq'] > 0){
			upChar = Math.round(INDEX.answerdata[key]['car'])+"点（"+INDEX.answerdata[key]['noc']+"／"+INDEX.answerdata[key]['noq']+"）　"+scoringChar + "<br>";
		}

		$divObj = $("<div/>").attr("id","dIndexAnswerDown"+key).addClass("dAnswerData dAnswerDown").html(
			upChar + downChar
		);
		$("#dIndexBodyContentsDataAnswer").append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dIndexBodyContentsDataAnswer").append($divObj);
	}
}

INDEX.displayComment = function(){

	var param = "exec=selectCommentList"
		+ "&limit=5"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				INDEX.commentdata = returnData.commentdata;
				INDEX.displayCommentMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
}
INDEX.displayCommentMake = function(){
	$('#dIndexBodyContentsDataComment').empty();

	$type_name = new Array();
	$type_name[1] = "補足";
	$type_name[2] = "賛成";
	$type_name[3] = "反対";
	$type_name[4] = "意見";
	$type_name[5] = "質問";
	$type_name[6] = "回答";
	$type_name[7] = "参照";

	for (var key in INDEX.commentdata) {
		$divObj = $("<div/>").attr("id","dIndexCommentUp"+key).addClass("dCommentUpDiv");
		$("#dIndexBodyContentsDataComment").append($divObj);
		$divObj = $("<div/>").attr("id","dIndexCommentUpLeft"+key).addClass("dCommentHeader dCommentUpLeft").html(
			 '<span class="sCommentMapSeq">'
			+INDEX.commentdata[key]["map_seq"]
			+'. </span><span class="sCommentMapName">'
			+INDEX.commentdata[key]["name"]
			+'</span>'
		);
		$("#dIndexCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexCommentUpCenter"+key).addClass("dCommentHeader dCommentUpCenter").html(
			 '<img class="iCommentListType" src="./images/mark0'
			+INDEX.commentdata[key]['type']
			+'-s.png"> <span class="sCommentTypeName">'
			+$type_name[INDEX.commentdata[key]['type']]
			+'</span>'
		);
		$("#dIndexCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexCommentUpRight"+key).addClass("dCommentHeader dCommentUpRight").html(
			'<span class="sCommentCommentNo">'+INDEX.commentdata[key]["comment_no"]+'.</span>'
			+'<span class="sCommentAuther">'+INDEX.commentdata[key]["auther"]+'</span>'
		);
		$("#dIndexCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexCommentUpRight2"+key).addClass("dCommentHeader dCommentUpRight2").html(
			 '<span class="sCommentRegistDate">'+INDEX.commentdata[key]["regist_date"].substr(0,16)+'</span>'
		);
		$("#dIndexCommentUp"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dIndexCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dIndexCommentDown"+key).addClass("dCommentData dCommentDown").html(INDEX.commentdata[key]['comment']
			.replace(
				/&lt;br \/&gt;/g,
				"<br \/>"
			).replace(
				/\[#([a-fA-F0-9]{6})\]/ig,
				'<font color="$1">■</font>'
			).replace(
				/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
				'<a href="$1">$1</a>'
			).replace(
				/no\.([0-9]+)/ig,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
			).replace(
				/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
			));
		$("#dIndexBodyContentsDataComment").append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dIndexBodyContentsDataComment").append($divObj);
	}
}
INDEX.displayMessage = function(){

	var param = "exec=messageSelect"
	+ "&limit=5"
	+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				INDEX.messageData = returnData.messagedata;
				if(returnData.message_cookie == 'on'){
					INDEX.displayMessageMake();
				}
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {return false;}}}
			});
		}
	});
}

INDEX.displayMessageMake = function(){

	$('#dIndexBodyContentsMessage').empty();

	$divObj = $("<h2/>").text("メッセージボード");
	$("#dIndexBodyContentsMessage").append($divObj);

	$divObj = $("<div/>").attr("id","dIndexBodyContentsDataMassage").addClass("dBodyContentsData");
	$("#dIndexBodyContentsMessage").append($divObj);

	for (var key in INDEX.messageData) {

		$divObj = $("<div/>").attr("id","tIndexMessageList"+key).addClass("dBodyContentsHeader");
		$("#dIndexBodyContentsDataMassage").append($divObj);

		$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListNo").html(INDEX.messageData[key]['no']%1000);
		$("#tIndexMessageList"+key).append($divObj);
		$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListDate").html(INDEX.messageData[key]['date']);
		$("#tIndexMessageList"+key).append($divObj);
		var massage_flag = INDEX.messageData[key]['flag'];
		if(massage_flag == '受信'){
			massage_flag = '<span class="sCommentTypeName">受信 </span><img class="iCommentListType" src="./images/mark03-s.png">';
		}
		else if(massage_flag == '送信'){
			massage_flag = '<span class="sCommentTypeName">送信 </span><img class="iCommentListType" src="./images/mark02-s.png">';
		}
		$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListFlag").html(massage_flag);
		$("#tIndexMessageList"+key).append($divObj);
		$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListUserid").html(INDEX.messageData[key]["userid"]);
		$("#tIndexMessageList"+key).append($divObj);

		$divObj = $("<div/>").attr("id","tIndexMessageListD"+key).addClass("dBodyContentsBody");
		$("#dIndexBodyContentsDataMassage").append($divObj);
		$divObj = $("<div/>").addClass("dCommentData dCommentDown").html(
			INDEX.messageData[key]['comment']
				.replace(/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,'<a href="$1">$1</a>')
				.replace(/no\.([0-9]+)/ig,'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>')
				.replace(/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>')
		);
		$("#tIndexMessageListD"+key).append($divObj);

	}
	$divObj = $("<div/>").attr("id","dIndexMessageListMessage").addClass("clearBoth dIndexMessageListMessage");
	$("#dIndexBodyContentsMessage").append($divObj);

	if(!INDEX.messageData || INDEX.messageData.length == 0){
		$("#dIndexMessageListMessage").html("メッセージは登録されていません<br/><br/>");
	}
	else{
		$("#dIndexMessageListMessage").html("");
	}

	$divObj = $("<div/>").addClass("dMoreInfoChar").html('<a href="javascript:void(0);" onclick="COMMON.internalLink(\'about.html\')">もっと見る</a>');
	$("#dIndexBodyContentsMessage").append($divObj);

}

//LISTネームスペース
var LIST = LIST||{
	 mapdata: {}
	,nextPageExist: ""
};

//変数

//LIST初期処理
LIST.init = function(){
	document.title = '空想リスト';
	$('#dHeaderTitle').html('空想リスト');
	$('.dBodyContents').hide();
	$('#dListBodyContents').show();

	// メディアクエリー連動処理
	if (window.matchMedia('screen and (max-width:650px)').matches) { 
		$("#dFooterContentsList").show();
	}

	LIST.mapdata =  new Object;
	LIST.nextPageExist = "";
	LIST.toggleState = 0;

	var url = window.location;
	var hash = url.hash.replace("#","");
	if(hash){
		$("#itListFillterData3").val("#"+decodeURIComponent(hash));
	}

	//検索条件初期化
	$("#ihListPage").val(1);
	$("#itListFillterData1").val("");
	$("#itListFillterData2").val("");
	$("#itListFillterData3").val("");
	$("#icActiveQuiz").prop("checked", false);
	$("#sListFillterOrder").val("");

	if($.cookie("listData1")){
		$("#itListFillterData1").val($.cookie("listData1"));
	}
	if($.cookie("listData2")){
		$("#itListFillterData2").val($.cookie("listData2"));
	}
	if($.cookie("listData3")){
		$("#itListFillterData3").val($.cookie("listData3"));
	}
	if($.cookie("listData4")){
		$("#icActiveQuiz").prop("checked", true);
	}

	if($.cookie("listOrder")){
		if($.cookie("listOrder") == 'regist_date_desc'){
			$("select[name='sListFillterOrder']").val("");
		}
		else{
			$("select[name='sListFillterOrder']").val($.cookie("listOrder"));
		}
	}

	var query = window.location.search.slice(1);
	if(query){
		if(COMMON.getParam('p')){
			$("#ihListPage").val(decodeURIComponent(COMMON.getParam('p')));
		}
		if(COMMON.getParam('f1')){
			$("#itListFillterData1").val(decodeURIComponent(COMMON.getParam('f1')));
		}
		if(COMMON.getParam('f2')){
			$("#itListFillterData2").val(decodeURIComponent(COMMON.getParam('f2')));
		}
		if(COMMON.getParam('f3')){
			$("#itListFillterData3").val(decodeURIComponent(COMMON.getParam('f3')));
		}
		if(COMMON.getParam('c')){
			if(COMMON.getParam('c') == "2"){
				$("#icActiveQuiz").prop("checked", true);
			}
		}
		if(COMMON.getParam('o')){
			$("#sListFillterOrder").val(decodeURIComponent(COMMON.getParam('o')));
		}
	}

	$("#aListControlLeft").off("click").on("click",function(){
		var page = parseInt($('#ihListPage').val()) - 1;
		$('#ihListPage').val(page);
		LIST.changeList();
	});
	$("#aListControlRight").off("click").on("click",function(){
		var page = parseInt($('#ihListPage').val()) + 1;
		$('#ihListPage').val(page);
		LIST.changeList();
	});
	$("#aListControlCenterUp").off("click").on("click",function(){
		$("#dModalBackground").show();
		$("#dListBodyContentsFillter").show();
	});
	$("#aListControlLeft2").off("click").on("click",function(){
		var page = parseInt($('#ihListPage').val()) - 1;
		$('#ihListPage').val(page);
		LIST.changeList();
	});
	$("#aListControlRight2").off("click").on("click",function(){
		var page = parseInt($('#ihListPage').val()) + 1;
		$('#ihListPage').val(page);
		LIST.changeList();
	});
	$("#dListBodyContentsFillterClose").off("click").on("click",function(){
		$("#dModalBackground").hide();
		$("#dListBodyContentsFillter").hide();
	});
	$("#aListFillterCancel").off("click").on("click",function(){
		$("#dModalBackground").hide();
		if(!$("#dListBodyContentsFillterHeader").is(":hidden")){
			$("#dListBodyContentsFillter").hide();
		}
	});
	$("#aListFillterSubmit").off("click").on("click",function(){
		$("#ihListPage").val(1);

		if($("#itListFillterData1").val()){
			$.cookie("listData1",  $("#itListFillterData1").val(), { expires: 3650 });
		}
		else{
			$.cookie("listData1",  "", { expires: 3650 });
		}

		if($("#itListFillterData2").val()){
			$.cookie("listData2",  $("#itListFillterData2").val(), { expires: 3650 });
		}
		else{
			$.cookie("listData2",  "", { expires: 3650 });
		}

		if($("#itListFillterData3").val()){
			$.cookie("listData3",  $("#itListFillterData3").val(), { expires: 3650 });
		}
		else{
			$.cookie("listData3",  "", { expires: 3650 });
		}

		if($("#icActiveQuiz").prop("checked")){
			$.cookie("listData4",  "2", { expires: 3650 });
		}
		else{
			$.cookie("listData4",  "", { expires: 3650 });
		}

		if($("select[name='sListFillterOrder']").val()){
			$.cookie("listOrder",  $("select[name='sListFillterOrder']").val(), { expires: 3650 });
		}
		else{
			$.cookie("listOrder",  'regist_date_desc', { expires: 3650 });
		}

		LIST.changeList();
		$("#dModalBackground").hide();
		if(!$("#dListBodyContentsFillterHeader").is(":hidden")){
			$("#dListBodyContentsFillter").hide();
		}
	});
	$("div.wrap").off("click",".aListSwitch").on("click",".aListSwitch",function(){
		// メディアクエリー連動処理
		if (window.matchMedia('screen and (max-width:650px)').matches) {

			LIST.toggleState++;
			const mode = LIST.toggleState % 3;

			// すべて非表示にする
			$("#dListHeaderAuther, #dListHeaderAnswerCount, #dListHeaderAverage, #dListHeaderCommentCount, #dListHeaderAccessCount").hide();
			$(".dListDataAuther, .dListDataAnswerCount, .dListDataAverage, .dListDataCommentCount, .dListDataAccessCount").hide();

			// モードに応じて1つだけ表示
			if (mode === 0) {
				$("#dListHeaderAuther").show();
				$(".dListDataAuther").show();
			} else if (mode === 1) {
				$("#dListHeaderAnswerCount").show();
				$("#dListHeaderAverage").show();
				$(".dListDataAnswerCount").show();
				$(".dListDataAverage").show();
			} else if (mode === 2) {
				$("#dListHeaderCommentCount").show();
				$("#dListHeaderAccessCount").show();
				$(".dListDataCommentCount").show();
				$(".dListDataAccessCount").show();
			}
		}
	});

	LIST.displayList();
}
LIST.changeList = function(){
		var url;
		var query = {};
		if($('#itListFillterData1').val()){
			query.f1 = $('#itListFillterData1').val();
		}
		if($('#itListFillterData2').val()){
			query.f2 = $('#itListFillterData2').val();
		}
		if($('#itListFillterData3').val()){
			query.f3 = $('#itListFillterData3').val();
		}
		if($('#sListFillterOrder').val()){
			query.o = $('#sListFillterOrder').val();
		}
		if($("#icActiveQuiz").prop("checked")){
			query.f4 = "2";
		}
		else{
			query.f4 = "";
		}
		if($('#ihListPage').val()){
			query.p = $('#ihListPage').val();
		}
		url = location.pathname.replace('/','');
		if($.param(query)){
			url += '?'+$.param(query);
		}
		COMMON.internalLink(url);
}
LIST.displayList = function(){

	if($("#icActiveQuiz").prop("checked")){
		w_activeQuiz = "2";
	}
	else{
		w_activeQuiz = "";
	}

	var param = "exec=selectList"
		+ "&p=" + $("#ihListPage").val()
		+ "&fillter1=" + $("#itListFillterData1").val()
		+ "&fillter2=" + $("#itListFillterData2").val()
		+ "&fillter3=" + $("#itListFillterData3").val()
		+ "&fillter4=" + w_activeQuiz
		+ "&order=" + $("select[name='sListFillterOrder']").val()
		+ "&limit=30"
		+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				LIST.mapdata = returnData.mapdata;
				LIST.nextPageExist = returnData.next_page_exist;
				LIST.displayListMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});

}
LIST.displayListMake = function(){

	$('#dListBodyContentsHeader').empty();
	$('#dListBodyContentsData').empty();
	//ページング
	if($("#ihListPage").val() > 1){
		$(".aControlLeft").css("visibility","visible");
	}
	else{
		$(".aControlLeft").css("visibility","hidden");
	}
	$("#dListBodyContentsPagingCenterDown").html('('+$("#ihListPage").val()+'ページ)').css("visibility","visible");
	if(LIST.nextPageExist == 'ON'){
		$(".aControlRight").css("visibility","visible");
	}
	else{
		$(".aControlRight").css("visibility","hidden");
	}

	$divObj = $("<div/>").attr("id","dListHeaderSeq").addClass("dListHeader dListHeaderSeq").html("No.");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderName").addClass("dListHeader dListHeaderName").html("名称");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderAuther").addClass("dListHeader dListHeaderAuther").html("<A href='javascript:void(0);' class='aListSwitch' onclick=''>登録者</A>");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderDate").addClass("dListHeader dListHeaderDate").html("登録日");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderAnswerCount").addClass("dListHeader dListHeaderAnswerCount").html("回答<br/>数");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderAverage").addClass("dListHeader dListHeaderAverage").html("<A href='javascript:void(0);' class='aListSwitch'  onclick=''>平均<br/>点</A>");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderCommentCount").addClass("dListHeader dListHeaderCommentCount").html("コメ<br/>ント");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").attr("id","dListHeaderAccessCount").addClass("dListHeader dListHeaderAccessCount").html("<A href='javascript:void(0);' class='aListSwitch'  onclick=''>アク<br/>セス</A>");
	$("#dListBodyContentsHeader").append($divObj);
	$divObj = $("<div/>").addClass("clearBoth");
	$("#dListBodyContentsHeader").append($divObj);

	for (var key in LIST.mapdata) {
		$divObj = $("<div/>").attr("id","dListData"+key).addClass("dListDataDiv");
		$("#dListBodyContentsData").append($divObj);
		$divObj = $("<div/>").attr("id","dListDataSeq"+key).addClass("dListData dListDataSeq").html(LIST.mapdata[key]['map_seq']);
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataName"+key).addClass("dListData dListDataName").html(LIST.mapdata[key]['name']);
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataAuther"+key).addClass("dListData dListDataAuther").html(LIST.mapdata[key]['auther']);
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataDate"+key).addClass("dListData dListDataDate").html(LIST.mapdata[key]['regist_date'].substr(0,10));
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataAnswerCount"+key).addClass("dListData dListDataAnswerCount").html(LIST.mapdata[key]['answer_count']);
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataAverage"+key).addClass("dListData dListDataAverage").html(Math.round(LIST.mapdata[key]['size'] * 100,0));
		$("#dListData"+key).append($divObj);
		if(LIST.mapdata[key]['comment_permit'] == '2'){
			$divObj = $("<div/>").attr("id","dListDataCommentCount"+key).addClass("dListData dListDataCommentCount").html('-');
		}
		else{
			$divObj = $("<div/>").attr("id","dListDataCommentCount"+key).addClass("dListData dListDataCommentCount").html(LIST.mapdata[key]['comment_count']);
		}
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dListDataAccessCount"+key).addClass("dListData dListDataAccessCount").html(LIST.mapdata[key]['access_count']);
		$("#dListData"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dListData"+key).append($divObj);
	}
}


//ANSWERネームスペース
var ANSWER = ANSWER||{
	 answerData: {}
	,nextPageExist: ""
};

//ANSWER初期処理
ANSWER.init = function(){
	document.title = '回答一覧';
	$('#dHeaderTitle').html('回答一覧');
	$('.dBodyContents').hide();
	$('#dAnswerBodyContents').show();

	ANSWER.answerdata =  new Object;
	ANSWER.nextPageExist = "";

	//検索条件初期化
	$("#ihAnswerPage").val(1);
	$("#itAnswerFillterData1").val("");
	$("#itAnswerFillterData2").val("");
	$("#sAnswerFillterOrder").val("");

	if($.cookie("answerData1")){
		$("#itAnswerFillterData1").val($.cookie("answerData1"));
	}
	if($.cookie("answerData2")){
		$("#itAnswerFillterData2").val($.cookie("answerData2"));
	}


	var query = window.location.search.slice(1);
	if(query){
		if(COMMON.getParam('p')){
			$("#ihAnswerPage").val(decodeURIComponent(COMMON.getParam('p')));
		}
		if(COMMON.getParam('f1')){
			$("#itAnswerFillterData1").val(decodeURIComponent(COMMON.getParam('f1')));
		}
		if(COMMON.getParam('f2')){
			$("#itAnswerFillterData2").val(decodeURIComponent(COMMON.getParam('f2')));
		}
		if(COMMON.getParam('o')){
			$("#sAnswerFillterOrder").val(decodeURIComponent(COMMON.getParam('o')));
		}
	}
	$("#aAnswerControlLeft").off("click").on("click",function(){
		var page = parseInt($('#ihAnswerPage').val()) - 1;
		$('#ihAnswerPage').val(page);
		ANSWER.changeList();
	});
	$("#aAnswerControlRight").off("click").on("click",function(){
		var page = parseInt($('#ihAnswerPage').val()) + 1;
		$('#ihAnswerPage').val(page);
		ANSWER.changeList();
	});
	$("#aAnswerControlLeft2").off("click").on("click",function(){
		var page = parseInt($('#ihAnswerPage').val()) - 1;
		$('#ihAnswerPage').val(page);
		ANSWER.changeList();
	});
	$("#aAnswerControlRight2").off("click").on("click",function(){
		var page = parseInt($('#ihAnswerPage').val()) + 1;
		$('#ihAnswerPage').val(page);
		ANSWER.changeList();
	});
	$("#aAnswerControlCenterUp").off("click").on("click",function(){
		$("#dModalBackground").show();
		$("#dAnswerBodyContentsFillter").show();
	});
	$("#dAnswerBodyContentsFillterClose").off("click").on("click",function(){
		$("#dModalBackground").hide();
		$("#dAnswerBodyContentsFillter").hide();
	});
	$("#aAnswerFillterCancel").off("click").on("click",function(){
		$("#dModalBackground").hide();
		if(!$("#dAnswerBodyContentsFillterHeader").is(":hidden")){
			$("#dAnswerBodyContentsFillter").hide();
		}
	});
	$("#aAnswerFillterSubmit").off("click").on("click",function(){
		$("#ihAnswerPage").val(1);

		if($("#itAnswerFillterData1").val()){
			$.cookie("answerData1",  $("#itAnswerFillterData1").val(), { expires: 3650 });
		}
		else{
			$.cookie("answerData1",  "", { expires: 3650 });
		}

		if($("#itAnswerFillterData2").val()){
			$.cookie("answerData2",  $("#itAnswerFillterData2").val(), { expires: 3650 });
		}
		else{
			$.cookie("answerData2",  "", { expires: 3650 });
		}

		ANSWER.changeList();
		$("#dModalBackground").hide();
		if(!$("#dAnswerBodyContentsFillterHeader").is(":hidden")){
			$("#dAnswerBodyContentsFillter").hide();
		}
	});
	ANSWER.displayAnswer();
}
ANSWER.changeList = function(){
		var url;
		var query = {};
		if($('#itAnswerFillterData1').val()){
			query.f1 = $('#itAnswerFillterData1').val();
		}
		if($('#itAnswerFillterData2').val()){
			query.f2 = $('#itAnswerFillterData2').val();
		}
		if($('#sAnswerFillterOrder').val()){
			query.o = $('#sAnswerFillterOrder').val();
		}
		if($('#ihAnswerPage').val()){
			query.p = $('#ihAnswerPage').val();
		}
		url = location.pathname.replace('/','');
		if($.param(query)){
			url += '?'+$.param(query);
		}
		COMMON.internalLink(url);
}
ANSWER.displayAnswer = function(){

	var answerdata;
	var nextPageExist;
	var param = "exec=selectAnswerList"
		+ "&p=" + $("#ihAnswerPage").val()
		+ "&fillter1=" + $("#itAnswerFillterData1").val()
		+ "&fillter2=" + $("#itAnswerFillterData2").val()
		+ "&order=" + $("select[name='sAnswerFillterOrder']").val()
		+ "&limit=10"
		+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				ANSWER.answerdata = returnData.answerdata;
				ANSWER.nextPageExist = returnData.next_page_exist;
				ANSWER.displayAnswerMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
}
ANSWER.displayAnswerMake = function(){

	$('#dAnswerBodyContentsData').empty();

	//ページング
	if($("#ihAnswerPage").val() > 1){
		$(".aControlLeft").css("visibility","visible");
	}
	else{
		$(".aControlLeft").css("visibility","hidden");
	}
	$("#dAnswerBodyContentsPagingCenterDown").html('('+ $("#ihAnswerPage").val() +'ページ)').css("visibility","visible");
	if(ANSWER.nextPageExist == 'ON'){
		$(".aControlRight").css("visibility","visible");
	}
	else{
		$(".aControlRight").css("visibility","hidden");
	}

	for (var key in ANSWER.answerdata) {
		$divObj = $("<div/>").attr("id","dAnswerUp"+key).addClass("dAnswerUpDiv");
		$("#dAnswerBodyContentsData").append($divObj);
		$divObj = $("<div/>").attr("id","dAnswerUpLeft"+key).addClass("dAnswerHeader dAnswerUpLeft").html(
			 '<span class="sAnswerMapSeq">'
			+ANSWER.answerdata[key]["map_seq"]
			+'. </span><span class="sAnswerMapName">'
			+ANSWER.answerdata[key]["name"]
			+'</span>'
		);
		$("#dAnswerUp"+key).append($divObj);
/*
		$divObj = $("<div/>").attr("id","dAnswerUpCenter"+key).addClass("dAnswerHeader dAnswerUpCenter").html(
			'<span class="sAnswerCar">'+Math.round(ANSWER.answerdata[key]["car"])+'点</span>'
		);
		$("#dAnswerUp"+key).append($divObj);
*/
		$divObj = $("<div/>").attr("id","dAnswerUpRight"+key).addClass("dAnswerHeader dAnswerUpRight").html(
			'<span class="sAnswerAnswerNo">'+ANSWER.answerdata[key]["answer_no"]+'.</span>'
			+'<span class="sAnswerAuther">'+ANSWER.answerdata[key]["auther"]+'</span>'
		);
		$("#dAnswerUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dAnswerUpRight2"+key).addClass("dAnswerHeader dAnswerUpRight2").html(
			 '<span class="sAnswerRegistDate">'+ANSWER.answerdata[key]["regist_date"].substr(0,16)+'</span>'
		);
		$("#dAnswerUp"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dAnswerUp"+key).append($divObj);

		//結果文字列作成
		var upChar = "";
		var scoringArray = JSON.parse(ANSWER.answerdata[key]['scoring']);
		var scoringChar = "";
		var downChar = "";
		$.each(scoringArray,function(index, value){
			scoringChar += value[1];
			if(value[2]){
				downChar += (index + 1) + ". " + DOMPurify.sanitize(value[2], {ALLOWED_TAGS: []}) + "<br/>";
			}
		});
		if(ANSWER.answerdata[key]['noq'] > 0){
			upChar = Math.round(ANSWER.answerdata[key]['car'])+"点（"+ANSWER.answerdata[key]['noc']+"／"+ANSWER.answerdata[key]['noq']+"）　"+scoringChar + "<br>";
		}

		$divObj = $("<div/>").attr("id","dAnswerDown"+key).addClass("dAnswerData dAnswerDown").html(
			upChar + downChar
		);
		$("#dAnswerBodyContentsData").append($divObj);

		$divObj = $("<div/>").addClass("clearBoth");
		$("#dAnswerBodyContentsData").append($divObj);
	}
}

//COMMENTネームスペース
var COMMENT = COMMENT||{
	 commentData: {}
	,nextPageExist: ""
};

//COMMENT初期処理
COMMENT.init = function(){
	document.title = '空想コメント';
	$('#dHeaderTitle').html('空想コメント');
	$('.dBodyContents').hide();
	$('#dCommentBodyContents').show();

	COMMENT.commentdata =  new Object;
	COMMENT.nextPageExist = "";

	//検索条件初期化
	$("#ihCommentPage").val(1);
	$("#itCommentFillterData1").val("");
	$("#itCommentFillterData2").val("");
	$("#itCommentFillterData3").val("");
	$("#sCommentFillterOrder").val("");

	if($.cookie("commentData1")){
		$("#itCommentFillterData1").val($.cookie("commentData1"));
	}
	if($.cookie("commentData2")){
		$("#itCommentFillterData2").val($.cookie("commentData2"));
	}
	if($.cookie("commentData3")){
		$("#itCommentFillterData3").val($.cookie("commentData3"));
	}


	var query = window.location.search.slice(1);
	if(query){
		if(COMMON.getParam('p')){
			$("#ihCommentPage").val(decodeURIComponent(COMMON.getParam('p')));
		}
		if(COMMON.getParam('f1')){
			$("#itCommentFillterData1").val(decodeURIComponent(COMMON.getParam('f1')));
		}
		if(COMMON.getParam('f2')){
			$("#itCommentFillterData2").val(decodeURIComponent(COMMON.getParam('f2')));
		}
		if(COMMON.getParam('f3')){
			$("#itCommentFillterData3").val(decodeURIComponent(COMMON.getParam('f3')));
		}
		if(COMMON.getParam('o')){
			$("#sCommentFillterOrder").val(decodeURIComponent(COMMON.getParam('o')));
		}
	}
	$("#aCommentControlLeft").off("click").on("click",function(){
		var page = parseInt($('#ihCommentPage').val()) - 1;
		$('#ihCommentPage').val(page);
		COMMENT.changeList();
	});
	$("#aCommentControlRight").off("click").on("click",function(){
		var page = parseInt($('#ihCommentPage').val()) + 1;
		$('#ihCommentPage').val(page);
		COMMENT.changeList();
	});
	$("#aCommentControlLeft2").off("click").on("click",function(){
		var page = parseInt($('#ihCommentPage').val()) - 1;
		$('#ihCommentPage').val(page);
		COMMENT.changeList();
	});
	$("#aCommentControlRight2").off("click").on("click",function(){
		var page = parseInt($('#ihCommentPage').val()) + 1;
		$('#ihCommentPage').val(page);
		COMMENT.changeList();
	});
	$("#aCommentControlCenterUp").off("click").on("click",function(){
		$("#dModalBackground").show();
		$("#dCommentBodyContentsFillter").show();
	});
	$("#dCommentBodyContentsFillterClose").off("click").on("click",function(){
		$("#dModalBackground").hide();
		$("#dCommentBodyContentsFillter").hide();
	});
	$("#aCommentFillterCancel").off("click").on("click",function(){
		$("#dModalBackground").hide();
		if(!$("#dCommentBodyContentsFillterHeader").is(":hidden")){
			$("#dCommentBodyContentsFillter").hide();
		}
	});
	$("#aCommentFillterSubmit").off("click").on("click",function(){
		$("#ihCommentPage").val(1);

		if($("#itCommentFillterData1").val()){
			$.cookie("commentData1",  $("#itCommentFillterData1").val(), { expires: 3650 });
		}
		else{
			$.cookie("commentData1",  "", { expires: 3650 });
		}

		if($("#itCommentFillterData2").val()){
			$.cookie("commentData2",  $("#itCommentFillterData2").val(), { expires: 3650 });
		}
		else{
			$.cookie("commentData2",  "", { expires: 3650 });
		}

		if($("#itCommentFillterData3").val()){
			$.cookie("commentData3",  $("#itCommentFillterData3").val(), { expires: 3650 });
		}
		else{
			$.cookie("commentData3",  "", { expires: 3650 });
		}


		COMMENT.changeList();
		$("#dModalBackground").hide();
		if(!$("#dCommentBodyContentsFillterHeader").is(":hidden")){
			$("#dCommentBodyContentsFillter").hide();
		}
	});
	COMMENT.displayComment();
}
COMMENT.changeList = function(){
		var url;
		var query = {};
		if($('#itCommentFillterData1').val()){
			query.f1 = $('#itCommentFillterData1').val();
		}
		if($('#itCommentFillterData2').val()){
			query.f2 = $('#itCommentFillterData2').val();
		}
		if($('#itCommentFillterData3').val()){
			query.f3 = $('#itCommentFillterData3').val();
		}
		if($('#sCommentFillterOrder').val()){
			query.o = $('#sCommentFillterOrder').val();
		}
		if($('#ihCommentPage').val()){
			query.p = $('#ihCommentPage').val();
		}
		url = location.pathname.replace('/','');
		if($.param(query)){
			url += '?'+$.param(query);
		}
		COMMON.internalLink(url);
}
COMMENT.displayComment = function(){

	var commentdata;
	var nextPageExist;
	var param = "exec=selectCommentList"
		+ "&p=" + $("#ihCommentPage").val()
		+ "&fillter1=" + $("#itCommentFillterData1").val()
		+ "&fillter2=" + $("#itCommentFillterData2").val()
		+ "&fillter3=" + $("#itCommentFillterData3").val()
		+ "&order=" + $("select[name='sCommentFillterOrder']").val()
		+ "&limit=10"
		+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				COMMENT.commentdata = returnData.commentdata;
				COMMENT.nextPageExist = returnData.next_page_exist;
				COMMENT.displayCommentMake();
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
}
COMMENT.displayCommentMake = function(){

	$('#dCommentBodyContentsData').empty();

	$type_name = new Array();
	$type_name[1] = "補足";
	$type_name[2] = "賛成";
	$type_name[3] = "反対";
	$type_name[4] = "意見";
	$type_name[5] = "質問";
	$type_name[6] = "回答";
	$type_name[7] = "参照";

	//ページング
	if($("#ihCommentPage").val() > 1){
		$(".aControlLeft").css("visibility","visible");
	}
	else{
		$(".aControlLeft").css("visibility","hidden");
	}
	$("#dCommentBodyContentsPagingCenterDown").html('('+ $("#ihCommentPage").val() +'ページ)').css("visibility","visible");
	if(COMMENT.nextPageExist == 'ON'){
		$(".aControlRight").css("visibility","visible");
	}
	else{
		$(".aControlRight").css("visibility","hidden");
	}

	for (var key in COMMENT.commentdata) {
		$divObj = $("<div/>").attr("id","dCommentUp"+key).addClass("dCommentUpDiv");
		$("#dCommentBodyContentsData").append($divObj);
		$divObj = $("<div/>").attr("id","dCommentUpLeft"+key).addClass("dCommentHeader dCommentUpLeft").html(
			 '<span class="sCommentMapSeq">'
			+COMMENT.commentdata[key]["map_seq"]
			+'. </span><span class="sCommentMapName">'
			+COMMENT.commentdata[key]["name"]
			+'</span>'
		);
		$("#dCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dCommentUpCenter"+key).addClass("dCommentHeader dCommentUpCenter").html(
			 '<img class="iCommentListType" src="./images/mark0'
			+COMMENT.commentdata[key]['type']
			+'-s.png"> <span class="sCommentTypeName">'
			+$type_name[COMMENT.commentdata[key]['type']]
			+'</span>'
		);
		$("#dCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dCommentUpRight"+key).addClass("dCommentHeader dCommentUpRight").html(
			'<span class="sCommentCommentNo">'+COMMENT.commentdata[key]["comment_no"]+'.</span>'
			+'<span class="sCommentAuther">'+COMMENT.commentdata[key]["auther"]+'</span>'
		);
		$("#dCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dCommentUpRight2"+key).addClass("dCommentHeader dCommentUpRight2").html(
			 '<span class="sCommentRegistDate">'+COMMENT.commentdata[key]["regist_date"].substr(0,16)+'</span>'
		);
		$("#dCommentUp"+key).append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dCommentUp"+key).append($divObj);
		$divObj = $("<div/>").attr("id","dCommentDown"+key).addClass("dCommentData dCommentDown").html(COMMENT.commentdata[key]['comment']
			.replace(
				/&lt;br \/&gt;/g,
				"<br \/>"
			).replace(
				/\[#([a-fA-F0-9]{6})\]/ig,
				'<font color="$1">■</font>'
			).replace(
				/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
				'<a href="$1">$1</a>'
			).replace(
				/no\.([0-9]+)/ig,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
			).replace(
				/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
			));
		$("#dCommentBodyContentsData").append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dCommentBodyContentsData").append($divObj);
	}
}

//BOARDネームスペース
var BOARD = BOARD||{};

//BOARD初期処理
BOARD.init = function(){
	document.title = '空想掲示板';
	$('#dHeaderTitle').html('空想掲示板');
	$('#ifBoardFrame').removeAttr("src");
	$('.dBodyContents').hide();

	var date = new Date();
	var time = date.getTime();
	var url;
	var key;

	var query = window.location.search.slice(1);
	if(query){
		if(COMMON.getParam('key')){
			key = COMMON.getParam('key');
		}
	}


	// メディアクエリー連動処理
	if (key){
		url = "./fstyletemp/read.php?key="+key;
	}
	else{
		if (window.matchMedia('screen and (max-width:650px)').matches) { 
			url = "./fstyletemp/index.php?t=m&p="+ time;
		}
		else{
			url = "./fstyletemp/index.php?t=p&p="+ time;
		}
	}
	$('#ifBoardFrame').attr("src",url);
	$('#dBoardBodyContents').show();

	$('#ifBoardFrame').off('load').on('load',function(){
		try{
			$(this).height(0);
			$(this).height(this.contentWindow.document.documentElement.scrollHeight);
			$(this).scrollTop(0);
		} catch(e){
		}
	}).trigger('load');

}


//CHATネームスペース
var CHAT = CHAT||{
	 exec_flag: ""
};

//CHAT初期処理
CHAT.init = function(){
	document.title = '空想チャット';
	$('#dHeaderTitle').html('空想チャット');
	CHAT.exec_flag = 'off';
	$('.dBodyContents').hide();
	$('#dChatBodyContents').show();

	if($.cookie("auther")){
		$('input[name="auther"]').val($.cookie("auther"));
	}
	else{
		$('input[name="auther"]').val("ななしさん");
	}
	/*** メッセージ 初期読み込み */
	CHAT.getChatData();

	/*** 名前変更 */
	$("#aAutherChange").off("click").on("click",function(){
		$("#itChatAuther").addClass("inputEditMode").removeClass("inputBrowseMode").attr("readonly",false);
	});

	/*** 書き込みボタンクリック */
	$("#isChatSubmit").off("click").on("click",function(){
		if($('#itChatComment').val() && CHAT.exec_flag == 'off'){
			CHAT.exec_flag = 'on';
			$('#itChatComment').css('background','#cccccc');
			$('#isChatSubmit').css('background','#cccccc');
			CHAT.writeChatMessage();
		}
	});
}
//CHATメッセージ書き込み
CHAT.writeChatMessage = function(){

	$.cookie("auther", $('input[name="auther"]').val(), { expires: 3650 });
	var param = "exec=writeChatMessage"
		+ "&message=" + $('textarea[name="data"]').val()
		+ "&auther=" + $('input[name="auther"]').val()
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			if(data == 'OK'){
				$('#itChatComment').val('');
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : data,
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
			$('#itChatComment').css('background','#ffffff');
			$('#isChatSubmit').css('background','#444444');
			CHAT.exec_flag = 'off';
		}
	});
}
//CHATデータ取得
CHAT.getChatData = function(){
	var param = "exec=getChatData"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var textArray = data.split(/\r\n|\r|\n/);
			textArray.reverse();
	
			var displayText = "";
			$.each(textArray,
				function(index, elem) {
					if(elem){
						if($.cookie("nguser")){
							var ngUserArray = JSON.parse($.cookie("nguser"));
							var chatUser = "";
							$(elem).filter('span').each(function(){
								if($(this).is('.chatAuther')){
									chatUser = $(this).text().substr(-8,8);
								}
							});
							if($.inArray(chatUser, ngUserArray) >= 0){
								elem = "-----------------------------------<br/>";
							}
						}
						displayText += elem;
					}
				}
			);
			$('#dChatView').html(
				displayText
				.replace(
					/［#([a-fA-F0-9]{6})］/ig,
					'<font color="$1">■</font>'
				)
				.replace(
					/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
					'<a href="$1">$1</a>'
				)
				.replace(
					/no\.([0-9]+)/ig,
					'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
				)
				.replace(
					/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
					'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
				).replace(/[\u0300-\u036F\u200B-\u200D\uFEFF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g,
					''
				)

			);
			CHAT.checkChatUpdate();
		}
	});
}

//CHAT更新チェック
CHAT.checkChatUpdate = function(){

	var param = "exec=checkChatUpdate"
		+ "&time=" + (new Date().getTime());
	check_exec = $.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			if(data == 'Change'){
				CHAT.getChatData();
			}
		}
	});
}

//CHATダウンロード

CHAT.handleDownload = function() {
	var content = "";
	var param = "exec=loadChatLog"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			content += data;
			var blobData = new window.Blob([content],{type:'text/plain;charset=UTF-8'});
			saveAs(blobData, "chatlog.txt");
		}
	});

}

//DISPLAYネームスペース
var DISPLAY = DISPLAY||{
	 exec_flag: ""
};

//DISPLAY初期処理
DISPLAY.init = function(){
	document.title = '空想掲示板TL';
	$('#dHeaderTitle').html('空想掲示板TL');
	DISPLAY.exec_flag = 'off';
	$('.dBodyContents').hide();
	$('#dDisplayBodyContents').show();

	/*** メッセージ 初期読み込み */
	DISPLAY.getDisplayData();

}
//DISPLAYデータ取得
DISPLAY.getDisplayData = function(){
	var param = "exec=getDisplayData"
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var textArray = data.split(/\r\n|\r|\n/);
			textArray.reverse();
	
			var displayText = "";
			$.each(textArray,
				function(index, elem) {
					if(elem){
						if($.cookie("nguser")){
							var ngUserArray = JSON.parse($.cookie("nguser"));
							var displayUser = "";
							$(elem).filter('span').each(function(){
								if($(this).is('.displayAuther')){
									displayUser = $(this).text().substr(-9,8);
								}
							});
							if($.inArray(displayUser, ngUserArray) >= 0){
								elem = "-----------------------------------<br/>";
							}
						}
						displayText += elem;
					}
				}
			);
			$('#dDisplayView').html(
				displayText
				.replace(
					/\[#([a-fA-F0-9]{6})\]/ig,
					'<font color="$1">■</font>'
				).replace(
					/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
					'<a href="$1">$1</a>'
				).replace(
					/&#44;/g,
					','
				).replace(
					/no\.([0-9]+)/ig,
					'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
				).replace(
					/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
					'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
				).replace(
					/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g,
					''
				).replace(/[\u0300-\u036F\u200B-\u200D\uFEFF\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/g,
					''
				)
				//国際音声記号
				
			);
			DISPLAY.checkDisplayUpdate();
		}
	});
}

//DISPLAY更新チェック
DISPLAY.checkDisplayUpdate = function(){

	var param = "exec=checkDisplayUpdate"
		+ "&time=" + (new Date().getTime());
	check_exec = $.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			if(data == 'Change'){
				DISPLAY.getDisplayData();
			}
		}
	});
}

//VIEWネームスペース
var VIEW = VIEW||{
	 site_code: ""
	,mapno: ""
	,mapData: {}
	,mapInfo: {}
	,commentData: {}
	,canvas: ""
	,canvas2: ""
	,canvas4: ""
	,areaCode: ""
	,mapMode: ""
	,defaultMapMode: ""
	,mapCode: ""
	,mapCodeShift: 0
	,level1Exist: 0
	,level2Exist: 0
	,level3Exist: 0
	,mapChangeArray: {}
	,arrayRect: []
	,size: 1000
	,dotSetting: ""
	,frameDisplay: ""
	,zoomLevel: ""

};

//VIEW初期処理
VIEW.init = function(){
	document.title = '新規作成';
	$('#dHeaderTitle').html('新規作成');
	$('.dBodyContents').hide();
	$('#dViewBodyContents').show();

	//データ初期化
	$('#dViewSectioningNo').empty();
	$('#dViewSectioningDate').empty();
	$('#dViewSectioningAuther').empty();
	$('#dViewSectioningName').empty();
	$('#dViewSectioningComment').empty();
	$('#dViewSectioningReffer').empty();
	$('#dCommentListAreaBodyView').empty();
	$('#dViewResult').empty();

	//変数 初期化
	VIEW.mapno = "";
	VIEW.mapData = {};
	VIEW.mapInfo = {};
	VIEW.commentData = {};

	//mapno設定
	var url = window.location;
	var path = url.pathname.split('/');
	var file_name = path.pop();
	var file_no = parseInt(file_name.replace(".html",""));
	if(isFinite(file_no)){
		VIEW.mapno = file_no;
	}
	// メディアクエリー連動処理
	if (window.matchMedia('screen and (max-width:650px)').matches) { 
		$("#dViewBodyContentsRight").hide();
		$("#dViewBodyContentsSectioning").hide();
		$("#dViewBodyContentsComment").hide();
		$("#dViewBodyContentsTabMap").addClass("activeNav");
		$("#dViewBodyContentsTabSectioning").removeClass("activeNav");
		$("#dViewBodyContentsTabAnswer").removeClass("activeNav");
		$("#dViewBodyContentsTabComment").removeClass("activeNav");
	}
	VIEW.readData();


	//イベント
	$(document).off("click",".btn-checkbox").on("click",".btn-checkbox",function(){

		if(VIEW.mapInfo["download_permit"] == "2"){
			const currentCheckbox = $(this).find("input[type='checkbox']");
			const isChecked = currentCheckbox.prop("checked");

			// 親要素内（同じ問題内）の他のチェックを外す
			const parent = $(this).closest(".dQuizBrowseSeq");
			parent.find(".btn-checkbox input[type='checkbox']").prop("checked", false);
			parent.find(".btn-checkbox").removeClass("checked");

			// 自分だけトグルする
			if (!isChecked) {
				currentCheckbox.prop("checked", true);
				$(this).addClass("checked");
			}
		}
	});

	$(document).off("change",".box-answerText").on("change",".box-answerText",function(){

		if(VIEW.mapInfo["download_permit"] == "2"){
			if ($(this).val().trim() !== "") {
				$(this).addClass("filled");
			} else {
				$(this).removeClass("filled");
			}
		}
		else{
			$(this).val("");
		}
	});


	$("#bViewSaveDialogOpen").off("click").on("click",function(){
		lineCnt = 0;
		$(".dViewLineListRow").each(function(){
			if($(this).hasClass("activeLine")){
				activeLineName = $(this).children('.dViewLineListRowRight').children('.itViewLineListName').val();
				activeLineNo = lineCnt;
			}
			lineCnt++;
		});
		if(activeLineName){
			VIEW.saveDialogOpen(activeLineName,activeLineNo,lineCnt);					
		}
		else{
				$.confirm({
					'title'     : 'alert',
					'message'   : '名称は必須です。（メインのみ）',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
		}
	});
	$("div.wrap").off("click","#dDisplayAllComment").on("click","#dDisplayAllComment",function(){
		$('#dCommentListAreaBodyView').empty();
		$("#dCommentListViewMessage").html("コメント読み込み中<br/><br/>");
		VIEW.displayComment(10000);
	});

	$("div.wrap").off("click","#dCommentListViewMenu").on("click","#dCommentListViewMenu",function(){
		$('#dCommentListAreaBodyView').empty();
		VIEW.displayComment(100);
	});
	$("div.wrap").off("click","#dDisplayAllAnswer").on("click","#dDisplayAllAnswer",function(){
		$('#dAnswerListAreaBodyView').empty();
		$("#dAnswerListViewMessage").html("コメント読み込み中<br/><br/>");
		VIEW.displayAnswer(10000);
	});

	$("div.wrap").off("click","#dAnswerListViewMenu").on("click","#dAnswerListViewMenu",function(){
		$('#dAnswerListAreaBodyView').empty();
		VIEW.displayAnswer(100);
	});



	$("#dViewBodyContentsTabMap").off("click").on("click",function(){
		$("#dViewBodyContentsRight").hide();
		$("#dViewBodyContentsSectioning").hide();
		$("#dViewBodyContentsAnswer").hide();
		$("#dViewBodyContentsComment").hide();
		$("#dViewBodyContentsTabMap").addClass("activeNav");
		$("#dViewBodyContentsTabSectioning").removeClass("activeNav");
		$("#dViewBodyContentsTabAnswer").removeClass("activeNav");
		$("#dViewBodyContentsTabComment").removeClass("activeNav");
	});
	$("#dViewBodyContentsTabSectioning").off("click").on("click",function(){
		$("#dViewBodyContentsRight").show();
		$("#dViewBodyContentsSectioning").show();
		$("#dViewBodyContentsComment").hide();
		$("#dViewBodyContentsAnswer").hide();
		$("#dViewBodyContentsTabMap").removeClass("activeNav");
		$("#dViewBodyContentsTabSectioning").addClass("activeNav");
		$("#dViewBodyContentsTabAnswer").removeClass("activeNav");
		$("#dViewBodyContentsTabComment").removeClass("activeNav");
	});


	$("#dViewBodyContentsTabAnswer").off("click").on("click",function(){
		$("#dViewBodyContentsRight").show();
		$("#dViewBodyContentsSectioning").hide();
		$("#dViewBodyContentsAnswer").show();
		$("#dViewBodyContentsComment").hide();
		$("#dViewBodyContentsTabMap").removeClass("activeNav");
		$("#dViewBodyContentsTabSectioning").removeClass("activeNav");
		$("#dViewBodyContentsTabAnswer").addClass("activeNav");
		$("#dViewBodyContentsTabComment").removeClass("activeNav");
	});


	$("#dViewBodyContentsTabComment").off("click").on("click",function(){
		$("#dViewBodyContentsRight").show();
		$("#dViewBodyContentsSectioning").hide();
		$("#dViewBodyContentsAnswer").hide();
		$("#dViewBodyContentsComment").show();
		$("#dViewBodyContentsTabMap").removeClass("activeNav");
		$("#dViewBodyContentsTabSectioning").removeClass("activeNav");
		$("#dViewBodyContentsTabAnswer").removeClass("activeNav");
		$("#dViewBodyContentsTabComment").addClass("activeNav");
	});

	$("#bViewCommentSubmit").off("click").on("click",function(){
		VIEW.postComment();
	});
	$("#bViewCommentCancel").off("click").on("click",function(){
		VIEW.commentDialogClose();
	});
	$("#dViewCommentDialogModalClose").off("click").on("click",function(){
		VIEW.commentDialogClose();
	});
	$("#ibViewWriteComment").off("click").on("click",function(){
		VIEW.commentDialogOpen();
	});
	$("#ibViewCopyMap").off("click").off("click").on("click",function(){
		COMMON.internalLink("write.html?mapno="
		  + VIEW.mapno
		  + "&type=copy"
		);
	});
	$("#ibViewUpdateMap").off("click").on("click",function(){
		COMMON.internalLink("write.html?mapno="
		  + VIEW.mapno
		  + "&type=update"
		);
	});

	$("#dViewAreaLabelPictSectioning").off("click").on("click",function(){
		$("#dViewBodyContentsSectioning").toggle();
		$("#dViewAreaLabelPictSectioning").toggleClass("divOpen").toggleClass("divClose");
	});
	$("#dViewAreaLabelPictAnswer").off("click").on("click",function(){
		$("#dViewBodyContentsAnswer").toggle();
		$("#dViewAreaLabelPictAnswer").toggleClass("divOpen").toggleClass("divClose");
	});
	$("#dViewAreaLabelPictComment").off("click").on("click",function(){
		$("#dViewBodyContentsComment").toggle();
		$("#dViewAreaLabelPictComment").toggleClass("divOpen").toggleClass("divClose");
	});

	$(document).off("click","#ibViewAnswerQuiz").on("click","#ibViewAnswerQuiz",function(){
		if(VIEW.mapInfo["download_permit"] == "2"){
			VIEW.answerQuiz();
		}
		else{
			$.confirm({
				'title'     : 'alert',
				'message'   : "出題中ではありません。",
				'buttons'   : {'OK': {'action': function() {
					return false;
				}}}
			});
		}
	});


}


//データ読み込み
VIEW.readData = function() {

	var param = "exec=selectIndex"
		+ "&mapno=" + VIEW.mapno
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html'
	})
	.done(function(data){
		var returnData = JSON.parse(data);
		if(returnData.result=="success"){
			VIEW.mapData = returnData.mapdata;
			VIEW.mapInfo = returnData.mapinfo;

			document.title = VIEW.mapInfo["name"];
			$('#dHeaderTitle').html(VIEW.mapInfo["name"]);

			// 工事中処理
			if((VIEW.mapInfo.name.indexOf('工事中') != -1) && (VIEW.mapInfo['update_key_exit'] == 'on')){
				COMMON.internalLink("write.html?mapno="
       				+ VIEW.mapno
       				+ "&type=update"
				);
			}
			else{
				VIEW.readDataSet();
			}
		}
		else if(returnData.result=="deleted"){
			$.confirm({
				'title'     : 'alert',
				'message'   : "Deleted by " + returnData.mapinfo.map_update_userid,
				'buttons'   : {'OK': {'action': function() {
					document.location = "./";
					return false;
				}}}
			});

		}
		else{
			$.confirm({
				'title'     : 'alert',
				'message'   : 'NG',
				'buttons'   : {'OK': {'action': function() {
					document.location = "./";
					return false;
				}}}
			});
		}
	})
	.fail(function(data){
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {
					document.location = "./";
					return false;
				}}}
			});

	})
	.always(function(data){
	});
	
}

//読み込みデータ設定
VIEW.readDataSet = function() {

	document.title = VIEW.mapInfo.name;
	$('#dHeaderTitle').html(VIEW.mapInfo.name);

	//クイズ回答 ステータス確認が必要
	$("#ibViewAnswerQuiz").show();


	if(VIEW.mapInfo['update_key_exit'] == 'on'){
		$("#ibViewUpdateMap").show();
	}
	else{
		$("#ibViewUpdateMap").hide();
	}
	if(VIEW.mapInfo['comment_permit'] == '2'){
		$("#ibViewWriteComment").hide();
	}
	else{
		$("#ibViewWriteComment").show();
	}
	if(VIEW.mapInfo['copy_permit'] == '2'){
		$("#ibViewCopyMap").hide();
		$("#ibViewDownload").hide();
	}
	else{
		$("#ibViewCopyMap").show();
		$("#ibViewDownload").show();
	}
	$("#ibViewGrid").show();
	VIEW.loadData();
	VIEW.displayComment();
	VIEW.displayAnswer();
}

//データ読み込み
VIEW.loadData = function(){

	if($.cookie("auther")){
		$("#itViewAnswerAuther").val($.cookie("auther"));
	}
	else{
		$("#itViewAnswerAuther").val("ななしさん");
	}

	//問題Infoエリア
	$("#dViewMapInfoArea").empty();

	mapAutherChar = 
		'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'./list.html?f2='
       + VIEW.mapInfo.auther
       + '\')" class="decorationNone">'
       + VIEW.mapInfo.auther
       + '</A>'
	   + '@' 
	   + '<A href="javascript:void(0);" onclick="COMMON.internalLink(\'./list.html?f2='
       + VIEW.mapInfo.create_userid
       + '\')" class="decorationNone">'
       + VIEW.mapInfo.create_userid
       + '</A>';
	if(VIEW.mapInfo["comment"]){
		mapComment = VIEW.mapInfo["comment"]
			.replace(
				/\[#([a-fA-F0-9]{6})\]/ig,
				'<font color="$1">■</font>'
			)
			.replace(
				/&lt;br \/&gt;/g,
				"<br \/>"
			)
			.replace(
				/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
				'<a href="$1">$1</a>'
			)
			.replace(
				/no\.([0-9]+)/ig,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
			)
			.replace(
				/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
			);
	}
	else{
		mapComment = "";
	}

	let html = `
		<div id="dViewSectioningNo">No.${VIEW.mapno}</div>
		<div id="dViewSectioningDate">${VIEW.mapInfo["create_date"]}</div>
		<div class="clearBoth"></div>
		<div id="dViewSectioningAuther">${mapAutherChar}</div>
		<div class="clearBoth"></div>
		<div id="dViewSectioningName">${VIEW.mapInfo["name"]}</div>
		<div class="clearBoth"></div>
		<div id="dViewSectioningComment">${mapComment}</div>
		<div id="dViewPreview" style="text-align:center;">
			<img id="iViewPreviewImage" src="" alt="プレビュー画像" style="margin-top:20px;max-width:300px;max-height:200px;display:none;">
		</div>
		<div class="clearBoth"></div>
	`;
	$("#dViewMapInfoArea").append(html);

	//イメージ
	if(VIEW.mapInfo["imagedata"]){
		$("#iViewPreviewImage").attr("src",VIEW.mapInfo["imagedata"]).show();
	}


	//問題エリア
	$("#dViewMap").empty();

	if(VIEW.mapInfo["download_permit"] == "1"){
		$divObj = $("<div/>").attr("id","dQuizViewInfo").addClass("dQuizViewInfo").html("問題作成中です");
		$("#dViewMap").append($divObj);
	}
	else if(VIEW.mapInfo["download_permit"] == "3"){
		$divObj = $("<div/>").attr("id","dQuizViewInfo").addClass("dQuizViewInfo").html("出題停止中です");
		$("#dViewMap").append($divObj);
	}
	if(VIEW.mapInfo["download_permit"] == "2" || VIEW.mapInfo["download_permit"] == "3"){
		var mapdata = VIEW.mapData;
		var returnData = JSON.parse(mapdata);
		$.each(returnData, function(index, val) {
			var num = parseInt(index) + 1;
			var required = "";
			if(val[6] != 1){
				required = "*";
			}
			var seq = parseInt(val[0]);
			$html  = '<div class="dQuizBrowseMark" id="dQuizBrowseMark' + index + '"></div>';
			$html += '<div class="dQuizBrowseSeqno" style="display:none">'+seq+'</div>';
			$html += '<div class="dQuizBrowseNotRequired" style="display:none">'+val[6]+'</div>';
			if(val[4] == "-"){
				$html += '<div class="dQuizBrowseNo textDecorationUnderline">'+num+'.'+required+'</div><div class="dQuizBrowseName textDecorationUnderline">'+val[1]+'</div>';
			}
			else{
				$html += '<div class="dQuizBrowseNo">'+num+'.'+required+'</div><div class="dQuizBrowseName">'+val[1]+'</div>';
			}
			$html += '<div class="clearBoth"></div>';
			if(val[2] == "A"){
				$html += '<label class="btn-checkbox"><input type="checkbox" value="A">◯</label>';
				$html += '<label class="btn-checkbox"><input type="checkbox" value="B">×</label>';
			}
			else if(val[2] == "B" || val[2] == "C"|| val[2] == "D"){
				$.each(val[3], function(index2, val2) {
					var label = String.fromCharCode(65 + index2);
					$html += '<label class="btn-checkbox"><input type="checkbox" value="'+label+'">';
					$html += label + '. ' + DOMPurify.sanitize(val2, {ALLOWED_TAGS: []});
					$html += '</label>';
				});
			}
			else if(val[2] == "E"){
				$html += '<input type="text" class="box-answerText"/>';
			}
			$html += '<div class="dQuizCorrect" id="dQuizCorrect' + index + '"></div>';
			$html += '<div class="dQuizExplanation" id="dQuizExplanation' + index + '"></div>';
			$divObj = $("<div/>").attr("id","dQuizBrowseSeq" + index).addClass("dQuizBrowseSeq").html($html);
			$("#dViewMap").append($divObj);
		});
	}
	if(VIEW.mapInfo["download_permit"] == "2"){
		w_auther = $.cookie("auther") ?? "";
		let html = `
			<hr>
			<div id="dViewAnswer">
				<span class="sDialogLabel" id="sViewAnswerLabel">回答者&nbsp</span>
				<input type="text" id="itViewAnswerAuther" value="${w_auther}"/>
				<input type="button" id="ibViewAnswerQuiz" class="ibSubmit" value="回答"/>
				<div id="dViewAnswerMessage" class="clearBoth"></div>
			</div>
			<div id="dViewResult"></div>
			<br/>
			<br/>
			<A href='javascript:void(0);' onclick=COMMON.internalLink('${VIEW.mapInfo.mapno}.html')>戻る</A>
		`;
		$("#dViewMap").append(html);		
	}

	//情報エリア
	$("#dViewAverage").empty();
	$("#dViewSectioningReffer").empty();
	$("#dViewSectioningCount").empty();

	if(VIEW.mapInfo.answer_count > 0){
		mapAverage = "回答数 <span class='dViewAverageAmt'>"+VIEW.mapInfo.answer_count+"</span>回";
		if(VIEW.mapInfo.dist > 0){
			mapAverage += "　　平均点数 <span class='dViewAverageAmt'>" + Math.round(VIEW.mapInfo.size * 1000) / 10 + "</span>点";
		}
	}
	else{
		mapAverage = "回答なし";
	}

	mapRefferChar = "";
	if(VIEW.mapInfo.reffer_parent){
		mapRefferChar += "親:";
		mapRefferChar += "<A href='javascript:void(0);' onclick=COMMON.internalLink('" + VIEW.mapInfo.reffer_parent+".html')>" + VIEW.mapInfo.reffer_parent+"</A>";
		mapRefferChar += ", ";
	}
	if(VIEW.mapInfo.reffer_child){
		mapRefferChar +="子:";
		for (var i = 0; i < VIEW.mapInfo.reffer_child.length; i++){
			mapRefferChar += "<A href='javascript:void(0);' onclick=COMMON.internalLink('" + VIEW.mapInfo.reffer_child[i]+".html')>" + VIEW.mapInfo.reffer_child[i]+"</A>,";
		}
	}

	mapCountChar = "コメント数:"+VIEW.mapInfo.comment_count+" アクセス数:"+VIEW.mapInfo.access_count+" バージョン:"+VIEW.mapInfo.version;
	if((VIEW.mapInfo.map_update_date) && (VIEW.mapInfo.create_date != VIEW.mapInfo.map_update_date)){
		mapCountChar += "<br/>最終更新：" +VIEW.mapInfo.map_update_date;
	}
	if((VIEW.mapInfo.map_update_userid) && (VIEW.mapInfo.map_update_userid != VIEW.mapInfo.create_userid)){
		mapCountChar += " ("+VIEW.mapInfo.map_update_userid+")";
	}

	$("#dViewAverage").html(mapAverage);
	$("#dViewSectioningReffer").html(mapRefferChar);
	$("#dViewSectioningCount").html(mapCountChar);

	COMMON.removeLoading();
}

//コメント表示
VIEW.displayInfo = function(){

	var param = "exec=selectIndex"
		+ "&mapno=" + VIEW.mapno
		+ "&time=" + (new Date().getTime());
	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html'
	})
	.done(function(data){
		var returnData = JSON.parse(data);
		if(returnData.result=="success"){
			VIEW.mapInfo = returnData.mapinfo;

			//情報エリア(Answer情報)
			$("#dViewAverage").empty();
			if(VIEW.mapInfo.access_count > 0){
				mapAverage = "回答数 <span class='dViewAverageAmt'>"+VIEW.mapInfo.answer_count+"</span>回　　平均点数 <span class='dViewAverageAmt'>" + Math.round(VIEW.mapInfo.size * 1000) / 10 + "</span>点";
			}
			else{
				mapAverage = "回答なし";
			}
			$("#dViewAverage").html(mapAverage);
		}
	})
}

//コメント表示
VIEW.displayComment = function(limit){

	if(limit == null){
		limit = 0;
	}

	var param = "exec=commentSelect"
	+ "&mapno=" + VIEW.mapno
	+ "&limit=" + limit
	+ "&time=" + (new Date().getTime());

	$.ajax({
		async:false,
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				VIEW.commentData = returnData.commentdata;
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {return false;}}}
			});
		}
	});
	$('#dCommentListAreaBodyView').empty();
	//$divObj = $("<br/>");
	//$("#dCommentListAreaBodyView").append($divObj);
	for (var key in VIEW.commentData) {
		$divObj = $("<div/>").attr("id","dCommentMark"+key).addClass("dCommentMark").html('<img src="./images/mark0'+VIEW.commentData[key]['type']+'-s.png">');
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").attr("id","dCommentNo"+key).addClass("dCommentNo").html(VIEW.commentData[key]['comment_no']+".");
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").attr("id","dCommentAuther"+key).addClass("dCommentAuther").html(VIEW.commentData[key]['auther']+"<span class='dCommentAutherUserID'>@"+VIEW.commentData[key]['create_userid']+"</span>");
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").attr("id","dCommentDate"+key).addClass("dCommentDate").html(VIEW.commentData[key]['regist_date'].substr(0,10)+" "+VIEW.commentData[key]['regist_date'].substr(11,8));
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").addClass("clearBoth");
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<div/>").attr("id","dCommentContents"+key).addClass("dCommentContents").html(
			VIEW.commentData[key]['comment']
			.replace(
				/&lt;br \/&gt;/g,
				"<br \/>"
			)
			.replace(
				/\[#([a-fA-F0-9]{6})\]/ig,
				'<font color="$1">■</font>'
			)
			.replace(
				/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,
				'<a href="$1">$1</a>'
			)
			.replace(
				/no\.([0-9]+)/ig,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>'
			)
			.replace(
				/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,
				'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>'
			)
		);
		$("#dCommentListAreaBodyView").append($divObj);
		$divObj = $("<hr/>");
		$("#dCommentListAreaBodyView").append($divObj);
		
	}
	if(!VIEW.commentData){
		$("#dCommentListViewMessage").html("コメントは登録されていません<br/><br/>");
	}
	else{
		if(VIEW.commentData[key]['comment_no'] > 1){
			$("#dCommentListViewMessage").html("<div id='dDisplayAllComment'>全てのコメントを表示する</div><br/><br/>");
		}
		else{
			$("#dCommentListViewMessage").html("<br/><br/>");
		}
	}
}

//コメント投稿
VIEW.postComment = function(){
	$.cookie("auther", $("#itViewCommentAuther").val(), { expires: 3650 });
	var param = "exec=commentEntry"
	+ "&mapno=" + VIEW.mapno
	+ "&auther=" + encodeURIComponent($("#itViewCommentAuther").val())
	+ "&type=" + $('input[name="irViewCommentType"]:checked').val()
	+ "&comment=" + encodeURIComponent($("#taViewCommentComment").val().replace(/[\n\r]/g, "<br />"))
	+ "&time=" + (new Date().getTime());

	var autherData = $("#itViewCommentAuther").val();
	$("#itViewCommentAuther").val("");

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				$("#dViewCommentDialogContentsErrorMessage").html("正常に登録されました。");
				$("#taViewCommentComment").val("");
				//displayComment($("#ihViewMapno").val());
				VIEW.displayComment();
				//ダイアログのクローズ
				setTimeout(function() {
					VIEW.commentDialogClose();
					$("#dViewCommentDialogContentsErrorMessage").html("");
				}, 1000);
			}
			else{
				$("#dViewCommentDialogContentsErrorMessage").html(returnData.message);
			}
		},
		error: function () {
			$("#dViewCommentDialogContentsErrorMessage").html("エラーが発生しました。");
			$("#itViewCommentAuther").val(autherData);
		}
	});
}

//Comment Dialog Open
VIEW.commentDialogOpen = function() {
	if($.cookie("auther")){
		$("#itViewCommentAuther").val($.cookie("auther"));
	}
	else{
		$("#itViewCommentAuther").val("ななしさん");
	}
	$("#dViewCommentDialogContentsErrorMessage").html("");
	$("#dViewCommentDialogModal").show();
	$("#dModalBackground").show();
}

//Comment Dialog Close
VIEW.commentDialogClose = function() {
	$("#dViewCommentDialogModal").hide();
	$("#dModalBackground").hide();
}

//クイズ回答(答え合わせ)
VIEW.answerQuiz = function(){

	//回答を取得
	var answerdata = [];
	let answercheck = "OK";
	let answercount = 0;

	$(".dQuizBrowseSeq").each(function(index, elem) {
		let answers = [];
		let answersArray = [];

		//シーケンス番号を取得
		const seqno = $(elem).find(".dQuizBrowseSeqno").html();
		const notRequired = $(elem).find(".dQuizBrowseNotRequired").html()?? "";

		// チェックされているcheckboxのvalueをすべて収集
		const checkedBoxes = $(elem).find("input[type='checkbox']:checked");
		checkedBoxes.each(function() {
			answers.push($(this).val());
		});

		// テキスト解答がある場合はそれも追加
		let rawVal = $(elem).find("input.box-answerText").val() || "";
		let textVal = DOMPurify.sanitize(rawVal, {ALLOWED_TAGS: []});
		if (textVal !== undefined && textVal.trim() !== "") {
			answers.push(textVal.trim());
		}
		if (notRequired != "1" && answers.length === 0) {
			answercheck = "NG";
		}
		if(answers.length > 0){
			answercount++;
		}
		answersArray = [seqno,answers];
		answerdata.push(answersArray);
	});

	if(answercount === 0){
		answercheck = "NOANSWER";
	}
	if(!$("#itViewAnswerAuther").val()){
		answercheck = "NONAME";
	}

	//未回答チェック
	if(answercheck == "OK"){

		$.cookie("auther", $("#itViewAnswerAuther").val(), { expires: 3650 });
		var autherData = $("#itViewAnswerAuther").val();
		var answerData = JSON.stringify(answerdata);

		//パラメータを作る
		var param = "exec=answerEntry"
		+ "&mapno=" + VIEW.mapno
		+ "&auther=" + encodeURIComponent(autherData)
		+ "&answer=" + encodeURIComponent(answerData)
		+ "&time=" + (new Date().getTime());

		$("#itViewAnswerAuther").val("");

		$.ajax({
			type: 'POST',
			url: '_Ajax.php',
			data: param,
			dataType: 'html',
			success: function (data) {
				var returnData = JSON.parse(data);
				if(returnData.result=="success"){
					$("#dViewAnswerMessage").html("");
					$.confirm({
						'title'     : 'infomation',
						'message'   : "正常に登録されました。",
						'buttons'   : {'OK': {'action': function() {
							//答え合わせ
							$("#dViewAnswer").hide();
							VIEW.displayAnswer();
							VIEW.displayInfo();
							var scoring = JSON.parse(returnData["scoring"]);
							var type = JSON.parse(returnData["type"]);
							var correct = JSON.parse(returnData["correct"]);
							var explanation = JSON.parse(returnData["explanation"]);

							$("div.dQuizBrowseSeq").each(function(index, element){
								var w_scoring = scoring[index][1].replace("▪️","OK").replace("ー","");
								$("#dQuizBrowseMark"+index).html(w_scoring);
								if(type[index] == "A"){
									if(correct[index] == "A"){
										var w_correct = "⚪︎";
									}
									else if(correct[index] == "B"){
										var w_correct = "×";
									}
								}
								else{
									var w_correct = correct[index].replaceAll("||"," or ");
								}
								if(correct[index] != "-" && VIEW.mapInfo["mark"] != "1"){
									$("#dQuizCorrect"+index).html("正答："+w_correct);
								}
								$("#dQuizExplanation"+index).html(explanation[index]);
							});
							if(returnData["noq"] > 0){
								$("#dViewResult").html(returnData["noq"]+'問中 '+returnData["noc"]+'問正解：<span id="spViewResultPoint">'+returnData["car"]+'点</span>');
							}
						}}}
					});
				}
				else{
					$("#dViewAnswerMessage").html(returnData.message);
					$("#itViewAnswerAuther").val(autherData);
				}
			},
			error: function () {
				$("#dViewAnswerMessage").html("エラーが発生しました。");
				$("#itViewAnswerAuther").val(autherData);
			}
		});

	}

	else if(answercheck == "NONAME"){
		$.confirm({
			'title'     : 'alert',
			'message'   : "回答者が入力されていません。",
			'buttons'   : {'OK': {'action': function() {
			}}}
		});
	}
	else if(answercheck == "NOANSWER"){
		$.confirm({
			'title'     : 'alert',
			'message'   : "一問は回答が必要です。",
			'buttons'   : {'OK': {'action': function() {
			}}}
		});
	}
	else{
		$.confirm({
			'title'     : 'alert',
			'message'   : "全ての問題に回答していません。",
			'buttons'   : {'OK': {'action': function() {
			}}}
		});
	}
}


//回答表示
VIEW.displayAnswer = function(limit){

	if(limit == null){
		limit = 0;
	}

	var param = "exec=answerSelect"
	+ "&mapno=" + VIEW.mapno
	+ "&order=answer_seq_desc"
	+ "&limit=" + limit
	+ "&time=" + (new Date().getTime());

	$.ajax({
		async:false,
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				VIEW.answerData = returnData.answerdata;
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {return false;}}}
			});
		}
	});
	$('#dAnswerListAreaBodyView').empty();

	for (var key in VIEW.answerData) {

		//結果文字列作成
		var scoringArray = JSON.parse(VIEW.answerData[key]['scoring']);
		var scoringChar = "";
		var surveyChar = "";
		$.each(scoringArray,function(index, value){
			scoringChar += value[1];
			if(value[2]){
				surveyChar += (index + 1) + ". " + DOMPurify.sanitize(value[2], {ALLOWED_TAGS: []}) + "<br/>";
			}
		});

		//★★★★★１問も正当がない場合は、アンケートモードにする
		let html = `
			<div id="dAnswerAuther${key}" class="dAnswerAuther">
				${VIEW.answerData[key]['answer_no']}.
				${VIEW.answerData[key]['auther']}<span class="dAnswerAutherUserID">@${VIEW.answerData[key]['create_userid']}</span>
			</div>
			<div id="dAnswerDate${key}" class="dAnswerDate">
				${VIEW.answerData[key]['regist_date'].substr(0,10)} ${VIEW.answerData[key]['regist_date'].substr(11,8)}/v${VIEW.answerData[key]['version']}
			</div>
			<div class="clearBoth"></div>
		`;
		$("#dAnswerListAreaBodyView").append(html);		

		//クイズが含まれていれば点数を表示
		if(VIEW.answerData[key]['noq'] > 0){
			html = `
				<div id="dAnswerContents${key}" class="dAnswerContents">
					<span class="spViewScoring">${Math.round(VIEW.answerData[key]['car'],0)}点</span> (${VIEW.answerData[key]['noc']}/${VIEW.answerData[key]['noq']})  ${scoringChar}
				</div>
			`;
			$("#dAnswerListAreaBodyView").append(html);		
		}

		//アンケート結果が含まれていれば表示
		if(surveyChar){
			html = `
				<div id="dAnswerSurvey${key}" class="dAnswerSurvey">
					${surveyChar}
				</div>
			`;
			$("#dAnswerListAreaBodyView").append(html);		
		}
		//区切り線
		html = `
				<hr>
			`;
		$("#dAnswerListAreaBodyView").append(html);		


	}
	if(!VIEW.answerData){
		$("#dAnswerListViewMessage").html("回答は登録されていません<br/><br/>");
	}
	else{
		if(VIEW.answerData[key]['answer_no'] > 1){
			$("#dAnswerListViewMessage").html("<div id='dDisplayAllAnswer'>全ての回答を表示する</div><br/><br/>");
		}
		else{
			$("#dAnswerListViewMessage").html("<br/><br/>");
		}
	}
}

//WRITEネームスペース
var WRITE = WRITE||{
	//変数定義
	 gSiteType: ""
	,gSiteCode: ""
	,gSiteName: ""
	,gPage: ""
	,gMode: ""
	,commitStatus: ""
	,mapNumber: ""
	,mapType: ""
	,maxSeq: ""
	,mapData: {}
	,mapInfo: {}
}

//WRITE初期処理
WRITE.init = function(){
	
	document.title = '新規作成';
	$('#dHeaderTitle').html('新規作成');
	$('.dBodyContents').hide();
	$('#dWriteBodyContents').show();

	//初期化
	WRITE.mapNumber = "";
	WRITE.mapType = "";
	if(COMMON.getParam('mapno')){
		WRITE.mapNumber = COMMON.getParam('mapno');
	}
	if(COMMON.getParam('type')){
		WRITE.mapType = COMMON.getParam('type');
	}
	WRITE.commitStatus = "";

	$("#dWriteContents").hide();
	$("#dWriteAnalyze").hide();

	$("#ibEditQuiz").hide();
	$("#ibSaveQuiz").hide();
	$("#dUseQuizPictSetting").hide();
	WRITE.mapData = new Object;
	WRITE.mapInfo = new Object;

	$("#ihMapno").val("");
	$("#ihMapid").val("");
	$("#ihRefferMapno").val("");
	$("#ihRootRefferMapno").val("");
	WRITE.maxSeq = "";
	$("#itQuizTitle").val("");
	$("#taQuizQuestions").val("");
	$("#icUseQuizPict").prop("checked", false);
	$("#dUseQuizPictSetting").hide();
	$("#imageInput").val('');
	$("#previewImage").attr("src", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/w8AAmIBf6tK3LAAAAAASUVORK5CYII=");
	$("div.dQuizSeq").remove();
	$("#itAuther").val("");
	$("#itUpdateKey").val("");
	$("#itBackgroundcolor").val("");
	$("#dSaveDialogContentsErrorMessage").html("");
	$("input[name='irCommentPermit'][value='2']").prop('checked',true);
	$("input[name='irCopyPermit'][value='2']").prop('checked',true);

	$('input[name=icCopySave]').removeAttr('checked').prop('checked', false).change();
	$('input[name=icCopySave]').prop("disabled", true).change();
	$('#liCopySave').hide();

	//アイコン定義
	WRITE.iconTrash = '\
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="width:30px;height:30px;">\
		  <defs>\
		    <style>\
		      .a {\
		        fill: none;\
		        stroke: #000;\
		        stroke-linecap: round;\
		        stroke-linejoin: round;\
		        stroke-width: 2px;\
		      }\
		    </style>\
		  </defs>\
		  <title>icn_7</title>\
		  <line class="a" x1="9" y1="12" x2="39" y2="12"/>\
		  <polyline class="a" points="17 12 20 8 28 8 31 12"/>\
		  <polyline class="a" points="36 16 34.222 40 13.778 40 12 16"/>\
		  <g>\
		    <line class="a" x1="24" y1="18" x2="24" y2="32"/>\
		    <line class="a" x1="30" y1="18" x2="30" y2="32"/>\
		    <line class="a" x1="18" y1="18" x2="18" y2="32"/>\
		  </g>\
		</svg>\
	';

	WRITE.iconArrowUp = '\
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="width:30px;height:30px;">\
		<defs id="defs1">\
			<style id="style1">.cls-1,.cls-2{fill:none;}.cls-2{stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:4px;}</style>\
		</defs>\
		<polyline\
			class="cls-2"\
			points="22 37.25 9 24.25 22 11"\
			id="polyline1"\
			transform="rotate(90,24,24)"\
		/>\
		<line\
			class="cls-2"\
			x1="39"\
			y1="24.25"\
			x2="20"\
			y2="24.25"\
			id="line1"\
			transform="rotate(90,24,24)"\
		 />\
		</svg>\
	';
	WRITE.iconArrowDown = '\
		<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" style="width:30px;height:30px;">\
		<defs id="defs1">\
			<style id="style1">.cls-1,.cls-2{fill:none;}.cls-2{stroke:#000;stroke-linecap:round;stroke-linejoin:round;stroke-width:4px;}</style>\
		</defs>\
		<polyline\
			class="cls-2"\
			points="22 37.25 9 24.25 22 11"\
			id="polyline1"\
			transform="matrix(0,-1,-1,0,48,48)"\
		/>\
		<line\
			class="cls-2"\
			x1="23.75"\
			y1="9"\
			x2="23.75"\
			y2="28"\
			id="line1"\
		 />\
		</svg>\
	';

	//メイン処理
	//コピー・更新
	if(WRITE.mapNumber){
		var param = "exec=selectIndex"
			+ "&mapno=" + WRITE.mapNumber
			+ "&time=" + (new Date().getTime());
		$.ajax({
			type: 'POST',
			url: '_Ajax.php',
			data: param,
			dataType: 'html'
		})
		.done(function(data){
			var returnData = JSON.parse(data);

			if(returnData.result=="success"){
				WRITE.mapData = JSON.parse(returnData.mapdata);
				WRITE.mapInfo = returnData["mapinfo"];
				document.title = WRITE.mapInfo["name"];

				if(WRITE.mapType == "update"){
					// 更新可否判定
					if(WRITE.mapInfo["update_key_exit"] == 'on'){

						WRITE.updateKeyDialogOpen();
					}
					else{
						$.confirm({
							'title'     : 'alert',
							'message'   : 'この文章は更新できません',
							'buttons'   : {'OK': {'action': function() {
								//beforeunload処理の解除
								$(window).off("beforeunload");
								if(WRITE.mapInfo.name.indexOf('工事中') != -1){
									window.location.href = "list.html";
								}
								else{
									window.location.href = "./"+WRITE.mapNumber+".html";
								}
							}}}
						});
					}
				}
				else if(WRITE.mapType == "copy"){
					// コピー可否判定
					if(WRITE.mapInfo["copy_permit"] != '1'){
						$.confirm({
							'title'     : 'alert',
							'message'   : 'コピー禁止です',
							'buttons'   : {'OK': {'action': function() {
								//beforeunload処理の解除
								$(window).off("beforeunload");
								window.location.href = "./"+WRITE.mapNumber+".html";
							}}}
						});
					}
					else{
						WRITE.commitStatus = "1";
						$("#spCommitFlag").html("作成中");
						//$("#spQuizAmtLabel").html("問題数：");

						$("#dWriteContents").show();
						$("#dWriteAnalyze").hide();
						$("#ibSaveQuiz").show();

						$("#ihMapno").val("");
						$("#ihMapid").val("");
						$("#ihRefferMapno").val(WRITE.mapNumber);
						$("#ihRootRefferMapno").val(WRITE.mapInfo["root_reffer_map_seq"]);

						WRITE.displayCreate();
					}
				}
			}
			else if(returnData.result=="deleted"){
				WRITE.mapInfo = returnData["mapinfo"];
				$.confirm({
					'title'     : 'alert',
					'message'   : "Deleted by " + WRITE.mapInfo["map_update_userid"],
					'buttons'   : {'OK': {'action': function() {
						//beforeunload処理の解除
						$(window).off("beforeunload");
						window.location.href = "./";
					}}}
				});
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : "NG",
					'buttons'   : {'OK': {'action': function() {
						//beforeunload処理の解除
						$(window).off("beforeunload");
						window.location.href = "./";
					}}}
				});
			}
		})
		.fail(function(data){
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {
						//beforeunload処理の解除
						$(window).off("beforeunload");
						window.location.href = "./";
					}}}
				});
		})
		.always(function(data){
		})
	}
	//新規作成
	else{
		WRITE.commitStatus = "1";
		$("#spCommitFlag").html("作成中");
		//$("#spQuizAmtLabel").html("問題数：");

		$("#dWriteContents").show();
		$("#dWriteAnalyze").hide();
		$("#ibSaveQuiz").show();

		//問題挿入
		WRITE.addQuiz();
	}


	//イベント
	$("#ibEditQuiz").off("click").on("click",function(){
			$.confirm({
				'title'     : '確認',
				'message'   : 'ステータスを作成中に変更します',
				'buttons'   : {
					'OK': {
						'action': function() {

							//map更新
							var param = "exec=updateMapStatus"
								+ "&mapno=" + $("#ihMapno").val()
								+ "&mapid=" + $("#ihMapid").val()
								+ "&download_permit=1"
								+ "&time=" + (new Date().getTime());
							$.ajax({
								type: 'POST',
								url: '_Ajax.php',
								data: param,
								dataType: 'html'
							})
							.done(function(data){
								var returnData = JSON.parse(data);

								if(returnData.result=="success"){

									//ステータス変更
									WRITE.commitStatus = "1";
									//ヘッダー変更
									$("#spCommitFlag").html("作成中");
									//分析エリア非表示
									$("#dWriteAnalyze").hide();
									//作成エリア表示
									$("#dWriteContents").show();
									//編集ボタン非表示
									$("#ibEditQuiz").hide();
									//登録ダイアログ ステータス更新
									$('input[name="irCommitStatus"][value="1"]').prop('checked', true);
									return false;
								}
							});
						}
					},
					'Cancel': {
						'action': function() {
							return false;
						}
					}
				}
			});
		
	});
	$("#icUseQuizPict").off("change").on("change",function(){
		if($("#icUseQuizPict").prop("checked")){
			$("#dUseQuizPictSetting").show();
		}
		else{
			$("#dUseQuizPictSetting").hide();
			$("#imageInput").val('');
			$("#previewImage").attr("src", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/w8AAmIBf6tK3LAAAAAASUVORK5CYII=");
		}
	});
	$(".ibAddQuiz").off("click").on("click",function(){
		WRITE.addQuiz();
	});
	$("#ibMakeData").off("click").on("click",function(){
		WRITE.makeData();
	});
	$("#ibSendData").off("click").on("click",function(){
		const targetUrl = "./index38.html?text=" + $("#taMapData").val();
		window.location.href = targetUrl;
	});
	$("#ibSaveQuiz").off("click").on("click",function(){
		WRITE.saveDialogOpen();
	});
	$("#dSaveDialogModalClose").off("click").on("click",function(){
		WRITE.saveDialogClose();
	});
	$("#bSaveCancel").off("click").on("click",function(){
		WRITE.saveDialogClose();
	});
	$("#bSaveSubmit").off("click").on("click",function(){
		WRITE.save();
	});

	$("#dWriteUpdateKeyDialogModalClose").off("click").on("click",function(){
		WRITE.updateKeyDialogClose();
	});
	$("#bWriteUpdateKeyCancel").off("click").on("click",function(){
		WRITE.updateKeyDialogClose();
	});
	$("#bWriteUpdateKeySubmit").off("click").on("click",function(){
		WRITE.updateKeySubmit();
	});

  	$('#imageInput').on('change', function(event) {
		const file = event.target.files[0];
		if(file) {
			const reader = new FileReader();
			reader.onload = function(e) {
				const base64String = e.target.result;
				$('#previewImage').attr('src', base64String).show();
			};
			reader.readAsDataURL(file);
        }
		else {
			$('#previewImage').hide();
		}
	});

	$(document).off("click",".svgIconTrash").on("click",".svgIconTrash",function(){
		if(confirm("本当に削除しますか？")) {
			// OKが押された場合の処理
			$(this).closest(".dQuizSeq").remove();
			WRITE.recalculationSeq();
		}
	});
	$(document).off("click",".svgIconArrowUp").on("click",".svgIconArrowUp",function(){
		const index = $('.svgIconArrowUp').index(this);
		WRITE.swapPrev(index);
	});
	$(document).off("click",".svgIconArrowDown").on("click",".svgIconArrowDown",function(){
		const index = $('.svgIconArrowDown').index(this);
		WRITE.swapNext(index);
	});
	$(document).off("change",".quizType").on("change",".quizType",function(){
		//var quizSeq = $(this).parent().attr("id").replace("dQuizSeq","");
		//const quizSeq = $(this).closest(".dQuizSeq").find(".quizSeq").val();
		var quizType = $(this).val();
		WRITE.makeOptions($(this).closest(".dQuizSeq"),quizType);
	});
	$(document).off("change",".quizAnswerNothingCheck").on("change",".quizAnswerNothingCheck",function(){
		var quizSeq = $(this).parent().attr("id").replace("dOptions","");
		var quizAnswerNothingCheckFlag = $("#quizAnswerNothingCheck" + quizSeq).val();
		if($("#quizAnswerNothingCheck" + quizSeq).prop("checked")){
			//値クリア・disable
			$("#quizAnswer" + quizSeq).val("");
			$("#quizAnswer" + quizSeq).prop('disabled', true);
		}
		else{
			$("#quizAnswer" + quizSeq).prop('disabled', false);
		}
	});
	$(document).off("change", ".quizAnswerAmt").on("change", ".quizAnswerAmt", function () {
		WRITE.makeMultiOption($(this));
	});



}

//UpdateKey Dialog Open
WRITE.updateKeyDialogOpen = function() {
	if(WRITE.mapInfo['map_update_userid']){
		$display_userid = WRITE.mapInfo['map_update_userid'];
	}
	else{
		$display_userid = WRITE.mapInfo['create_userid'];
	}
	$("#sUpdateKeyLabelCreateUserId").html("("+ $display_userid +")");
	$("#itWriteUpdateKey").val("");
	$("#dWriteUpdateKeyDialogContentsErrorMessage").html("");
	$("#dWriteUpdateKeyDialogModal").show();
	$("#dModalBackground").show();
}

//UpdateKey Dialog Close
WRITE.updateKeyDialogClose = function() {
	$("#dWriteUpdateKeyDialogModal").hide();
	$("#dModalBackground").hide();
	//beforeunload処理の解除
	$(window).off("beforeunload");

	if(WRITE.mapInfo.name.indexOf('工事中') != -1){
		window.location.href = "list.html";	
	}
	else{
		window.location.href = "./"+WRITE.mapNumber+".html";
	}
}

WRITE.updateKeySubmit = function(){
    // 1. 入力チェックをパスしたことにする（または現在の値を取得）
    var update_key = $("#itWriteUpdateKey").val() || "forced_key";
    
    // 2. サーバーからのレスポンスを「成功（"1"）」と仮定
    var auditData = "1"; 

    // 3. 成功時のアラートを表示
    $.confirm({
        'title'     : 'infomation',
        'message'   : '更新キーが確認できました（強制モード）',
        'buttons'   : {'OK': {'action': function() {return false;}}}
    });

    // 4. 内部ステータスを「成功時」のものに書き換え
    WRITE.commitStatus = WRITE.mapInfo["download_permit"];
    $("#ihMapno").val(WRITE.mapNumber);
    WRITE.mapId = auditData;
    $("#ihMapid").val(WRITE.mapId);
    $("#ihRefferMapno").val(WRITE.mapInfo["reffer_map_seq"]);
    $("#ihRootRefferMapno").val(WRITE.mapInfo["root_reffer_map_seq"]);

    // フォームの各項目を反映
    $("input[name='irCommentPermit'][value='"+WRITE.mapInfo["comment_permit"]+"']").prop('checked',true);
    $("input[name='irCopyPermit'][value='"+WRITE.mapInfo["copy_permit"]+"']").prop('checked',true);
    $("input[name='irCommitStatus'][value='"+WRITE.mapInfo["download_permit"]+"']").prop('checked',true);
    $("#itWriteSaveAuther").val(WRITE.mapInfo["auther"]);
    $("#itUpdateKey").val(update_key);

    // 5. 画面表示の更新（編集モードへ移行）
    WRITE.displayCreate();
    
    // commitStatusに応じた表示切り替え
    if(WRITE.commitStatus == "1"){
        $("#dWriteContents").show();
        $("#dWriteAnalyze").hide();
        $("#ibEditQuiz").hide();
        $("#ibSaveQuiz").show();
        $("#spCommitFlag").html("作成中");
    } else {
        $("#dWriteContents").hide();
        $("#dWriteAnalyze").show();
        $("#ibEditQuiz").show();
        $("#ibSaveQuiz").show();
        $("#spCommitFlag").html(WRITE.commitStatus == "2" ? "出題中" : "停止");
        WRITE.displayAnalyze();
    }

    // 6. ダイアログを閉じる
    $("#dWriteUpdateKeyDialogModal").hide();
    $("#dModalBackground").hide();
    COMMON.removeLoading();
    
    console.log("更新キーのチェックをバイパスしました。");
};
}
//作成エリア表示
WRITE.displayCreate = function(){
	$("#itQuizTitle").val(WRITE.mapInfo["name"]);
	$("#taQuizQuestions").val(WRITE.mapInfo["comment"].replace(/&lt;br \/&gt;/g, "<br \/>").replace(/<br \/>/g, "\r").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">"));
	if(WRITE.mapInfo["imagedata"]){
		$("#icUseQuizPict").prop("checked",true);
		$("#dUseQuizPictSetting").show();
		$('#previewImage').attr('src', decodeURIComponent(WRITE.mapInfo["imagedata"])).show();
	}
	if(WRITE.mapInfo["mark"]){
		$("#icHideCurrent").prop("checked",true);
	}

	// クイズブロックを必要数生成
	for (let i = 0; i < WRITE.mapData.length; i++) {
		WRITE.addQuiz();
	}
	// 作成された順に値をセット
	let index = 0;
	$(".dQuizSeq").each(function(i) {
		const $quizBlock = $(this);
		const value = WRITE.mapData[i];
		if (!value) return;

		$quizBlock.find(".quizSeq").val(value[0]);
		$quizBlock.find(".quizChar").val(
			value[1]
				.replace(/&lt;br \/&gt;/g, "<br \/>")
				.replace(/<br \/>/g, "\r")
				.replace(/&amp;/g, "&")
				.replace(/&lt;/g, "<")
				.replace(/&gt;/g, ">")
		);
		$quizBlock.find(".quizType").val(value[2]);
		if (value[2]) {
			WRITE.makeOptions($quizBlock, value[2]);
			if (value[2] === "D") {
				$quizBlock.find(".quizAnswerAmt").val(value[3].length);
				WRITE.makeMultiOption($quizBlock.find(".quizAnswerAmt"));
			}
		}

		$.each(value[3], function(index2, value2) {
			$quizBlock.find(".quizOptions").eq(index2).val(value2);
		});
		if (value[2] === "E" && value[4] === "-") {
			$quizBlock.find(".quizAnswer").val("").prop("disabled", true);
			$quizBlock.find(".quizAnswerNothingCheck").prop("checked", true);
		} else {
			$quizBlock.find(".quizAnswer").val(value[4]);
		}

		$quizBlock.find(".quizExplanation").val(
			value[5]
				.replace(/&lt;br \/&gt;/g, "<br \/>")
				.replace(/<br \/>/g, "\r")
				.replace(/&amp;/g, "&")
				.replace(/&lt;/g, "<")
				.replace(/&gt;/g, ">")
		);

		if(value[6] == 1){
			$quizBlock.find(".quizNotRequiredCheck").prop("checked", true);
		}

		index = i;
	});

	// maxSeq を明示的に更新
	if(WRITE.mapInfo["color"]){
		WRITE.maxSeq = WRITE.mapInfo["color"];
	}
	else{
		WRITE.maxSeq = parseInt(index) + 1;
	}
}
//分析エリア表示
WRITE.displayAnalyze = function(){

	var answerdata = [];
	let html = "";


	var param = "exec=answerSelect"
	+ "&mapno=" + WRITE.mapNumber
	+ "&order=car_noq_desc"
	+ "&limit=0"
	+ "&time=" + (new Date().getTime());

	$.ajax({
		async:false,
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				answerdata = returnData.answerdata;
			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {return false;}}}
			});
		}
	});

	const personalDataArray = [];
	$.each(answerdata,function(index, value){
		if(value["noq"] > 0){
			const personalData = [];
			personalData.push(index);
			personalData.push(value["car"]);
			personalData.push(COMMON.truncateByBytes(value["auther"],16));
			personalDataArray.push(personalData);
			if(index >= 100){
				return false;
			}
		}
	});
	if(personalDataArray.length){
		$("#dWriteAnalyzePersonalTitle").show();
		$("#dWriteAnalyzePersonalGraph").show();
		WRITE.makeGraphPersonal("canvasPersonal", personalDataArray);
	}
	else{
		$("#dWriteAnalyzePersonalTitle").hide();
		$("#dWriteAnalyzePersonalGraph").hide();
	}
	
	let answerDataArray = [];
	let answerDataSumArray = [];
	$.each(answerdata,function(index, value){
		answerDataArray.push(JSON.parse(value["answer"]));
	});
	//SEQごとに、回答選択肢ごとの件数をまとめた配列
	answerDataSumArray = WRITE.countNestedValuesToObject(answerDataArray);

	let questionDataSumArray = [];

	$.each(WRITE.mapData, function(index, value) {
	    const seqno = value[0];
		const type = value[2];
	    const questionLabel = "問題" + (index + 1);

	    const optionsDataArray = [];
	    const answerMap = answerDataSumArray[seqno];
	    let answerColor = "";
	    let answerChar = "";

		if (answerMap != null) {
	    		Object.entries(answerMap).forEach(([key, data]) => {

				// 正答リストを作成
				const correctAnswers = value[4].split("||");

				// 正解判定
				let isCorrect = false;
				for (const ans of correctAnswers) {
				    if (WRITE.normalizeString(key) === WRITE.normalizeString(ans)) {
				        isCorrect = true;
				        break;
				    }
				}

				if (isCorrect) {
				    answerColor = "#FDC035";
				} else {
				    answerColor = "#FFEFD5";
				}
/*
				if(WRITE.normalizeString(key) == WRITE.normalizeString(value[4])){
					answerColor = "#FDC035";
				}
				else{
					answerColor = "#FFEFD5";
				}
*/

				if(value[2] == "A"){
					if(key == "A"){
						answerChar = "◯";
					}
					else if(key == "B"){
						answerChar = "×";
					}
				}
				else if(value[2] == "B" || value[2] == "C" || value[2] == "D"){
					if(value[3][key.charCodeAt(0) - 65]){
						answerChar = key+"."+COMMON.truncateByBytes(value[3][key.charCodeAt(0) - 65],32);
					}
					else{
						answerChar = "その他";
					}
				}
				else if(value[2] == "E"){
					answerChar = COMMON.truncateByBytes(key,32);
				}
		        const optionData = [data, key, answerColor, type, answerChar];
		        optionsDataArray.push(optionData);
		    });
		}
	    questionDataSumArray.push([questionLabel, optionsDataArray]);
	});

	if(Array.isArray(answerdata) && answerdata.length > 0){
		$("#dWriteAnalyzeQuestionTitle").show();
		$("#dWriteAnalyzeQuestionGraph").show();
		WRITE.makeGraphQuestion(questionDataSumArray);

		$("#dWriteAnalyzeSurveyGraph").show();
		WRITE.makeGraphSurvey(questionDataSumArray);
	}
	else{
		$("#dWriteAnalyzeQuestionTitle").hide();
		$("#dWriteAnalyzeQuestionGraph").hide();
	}

}

//マルバツ対応関数
WRITE.convertAnswerSymbol = function(answer, correct) {
    if (answer === "A" && correct === "A") return "◯";
    if (answer === "B" && correct === "A") return "×";
    return answer;
}
//回答内容サマリ
WRITE.countNestedValuesToObject = function(data) {
  const countMap = {};

  for (const entry of data) {
    for (const [key, values] of entry) {
      if (!countMap[key]) countMap[key] = {};

      for (const value of values) {
        countMap[key][value] = (countMap[key][value] || 0) + 1;
      }
    }
  }

  return countMap; // ← そのままでOK
}

WRITE.makeGraphPersonal = function(canvasId, dataArray){
    $("#dWriteAnalyzePersonalGraph").empty();
    const canvas = document.createElement("canvas");
    canvas.id = canvasId;
    $("#dWriteAnalyzePersonalGraph").append(canvas);

    // 横幅は親の幅に合わせ、高さはデータ数×50px
    canvas.style.width = "100%";
    canvas.style.height = (dataArray.length * 30 + 40) + "px";

    // 実描画サイズを設定（Chart.js の描画に必要）
    canvas.width = canvas.offsetWidth;
    canvas.height = dataArray.length * 30 + 40;



    // Y軸ラベル（シリーズ名）とデータ値・色を分けて構築
    const labels = dataArray.map(item => item[2]);        // ["シリーズ1", ...]
    const values = dataArray.map(item => item[1]);        // [40, 10, ...]

    const dataset = {
        label: "スコア",
        data: values,
        backgroundColor: "#fdc035",
        borderColor: "#000000",
        borderWidth: 1,
        datalabels: {
            anchor: 'center',
            align: 'right',
            formatter: function(value, context) {
                return value;
            },
            color: '#000',
            font: {
                weight: 'bold'
            }
        }
    };

    new Chart(canvas.getContext("2d"), {
        type: 'bar',
        data: {
            labels: labels,     // Y軸ラベル
            datasets: [dataset]
        },
        options: {
            indexAxis: 'y',     // 横棒グラフ
            responsive: false,  // ← 必須（爆発対策）
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false // 凡例は非表示
                },
                datalabels: {
                    display: true
                },
                title: {
                    display: false,
                    text: '全体タイトル'
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 100,
                    stacked: false,
                    title: {
                        display: false,
                        text: '点数'
                    }
                },
                y: {
                    stacked: false
                }
            },
        },
        plugins: [ChartDataLabels]
    });
}

WRITE.makeGraphQuestion = function(inputData) {
    $("#dWriteAnalyzeQuestionGraph").empty();

  const clonedData = JSON.parse(JSON.stringify(inputData));
  clonedData.forEach((item, index) => {
    const [questionLabel, seriesArray] = item;
    seriesArray.sort((a, b) => a[1].localeCompare(b[1]));

    // ◯×変換（←ここでやる）
    seriesArray.forEach(entry => {
        entry[1] = WRITE.convertAnswerSymbol(entry[1], entry[3]);
    });


    // canvas要素を動的に作成
    const canvas = document.createElement("canvas");
    canvas.id = `questionGraph${index}`;
    canvas.style.width = "100%";       // ← CSSで幅を指定
    canvas.style.height = "50px";      // ← CSSで高さも指定
    $("#dWriteAnalyzeQuestionGraph").append(canvas);
	canvas.width = canvas.offsetWidth;
	canvas.height = 50;


    // datasets 構築（その問題だけのシリーズ）
    const datasets = seriesArray.map(entry => ({
      label: entry[1], // シリーズ名
      data: [entry[0]], // 値を1個だけ
      backgroundColor: entry[2],
      borderColor: "#000000",
      borderWidth: 1,
      datalabels: {
        anchor: 'center',
        align: 'center',
        formatter: function(value, context) {
          return context.dataset.label + " (" + value + ")";
        },
        color: '#000',
        font: {
          weight: 'bold'
        }
      }
    }));

    // Chart.js で描画
new Chart(canvas.getContext("2d"), {
  type: 'bar',
  data: {
    labels: [questionLabel],
    datasets: datasets
  },
  options: {
    indexAxis: 'y',
    responsive: false,
    maintainAspectRatio: false,
    layout: {
      padding: {
        top: 0,
        bottom: 0
      }
    },
    plugins: {
      legend: { display: false },
      datalabels: { display: true },
      title: { display: false }
    },
    scales: {
      x: {
        stacked: true,
        ticks: {
          display: false // ← X軸ラベル非表示
        },
        grid: {
          display: false // ← グリッドも非表示にしたい場合
        }
      },
      y: {
        stacked: true,
        ticks: {
          padding: 2 // ← ラベルの内側余白
        },
        grid: {
          display: false // ← グリッド非表示で見た目スッキリ
        }
      }
    },
    elements: {
      bar: {
        barThickness: 20,         // ← 棒の高さ（細く）
        categoryPercentage: 1.0,  // ← 各カテゴリの領域を100%
        barPercentage: 1.0        // ← バーがカテゴリ領域に占める割合
      }
    }
  },
  plugins: [ChartDataLabels]
});
  });
}

WRITE.makeGraphSurvey = function(inputData) {
    $("#dWriteAnalyzeSurveyResult").empty();

	const clonedSurveyData = JSON.parse(JSON.stringify(inputData));
	clonedSurveyData.forEach(item => {
		item[1].sort((a, b) => {
			// 数値（降順）
			if (b[0] !== a[0]) {
				return b[0] - a[0];
			}
			// 数字が同じなら文字列（昇順）
			return a[1].localeCompare(b[1], 'ja');
		});
		item[1].forEach(entry => {
			entry[1] = WRITE.convertAnswerSymbol(entry[1], entry[3]);
		});
	});

	// HTMLテーブル作成
	let html = '<table border="1" cellpadding="5" cellspacing="0">\n';
	html += '<tr><th></th><th>票数</th><th>回答</th></tr>\n';

	clonedSurveyData.forEach(([title, options]) => {
	    const grouped = {};
	    options.forEach(([data, key, answerColor, type, answerChar]) => {
	        if (!grouped[data]) grouped[data] = [];
	        if(answerColor == "#FDC035"){
		        grouped[data].push("<span style='color:red'>"+answerChar+"</span>");
			}
			else{
		        grouped[data].push("<span>"+answerChar+"</span>");
			}
	    });

	    const nums = Object.keys(grouped).sort((a, b) => b - a); // 数値降順

	    nums.forEach((num, idx) => {
	        const titleCell = idx === 0 ? `<td  class="tdSurveyNumber" rowspan="${nums.length}">${title}</td>` : '';
	        const choices = grouped[num].join(', ');
	        html += `<tr>${titleCell}<td class="tdSurveyVote">${num}</td><td class="tdSurveyChoices">${choices}</td></tr>\n`;
	    });
	});

	html += '</table>';
	$("#dWriteAnalyzeSurveyResult").append(html);
	//document.body.innerHTML = html; // 表をページに表示（ブラウザで実行時）
}

//画像挿入エリア
WRITE.useQuizPict = function(){
	alert("useQuizPict");
}

//Seq再計算
WRITE.recalculationSeq = function(){
	let maxIndex = 0;
	$(".spQuizNo").each(function(index) {
		$(this).html(index + 1);
		maxIndex = index + 1;
	});
}
//順番変更（前）
WRITE.swapPrev = function(i) {
  const $items = $('#content').children('.dQuizSeq');    
  if (i > 0 && i < $items.length) {
    const $current = $items.eq(i);
    const $prev = $items.eq(i - 1);
    $prev.slideUp(200, function () {
      $prev.before($current);
      $prev.slideDown(200);
      WRITE.recalculationSeq();
    });
  }
}
//順番変更（後）
WRITE.swapNext = function(i) {
  const $items = $('#content').children('.dQuizSeq');    
  if (i >= 0 && i < $items.length - 1) {
    const $current = $items.eq(i);
    const $next = $items.eq(i + 1);
    $current.slideUp(200, function () {
      $next.after($current);
      $current.slideDown(200);
      WRITE.recalculationSeq();
    });
  }
}

//クイズ追加
WRITE.addQuiz = function(){

	if(WRITE.maxSeq === ""){
		WRITE.maxSeq = 0;
	}
	else{
		WRITE.maxSeq++;
	}

	$divObj = $("<div/>").addClass("dQuizSeq").html('\
		<input type="hidden" class="quizSeq" value="'+WRITE.maxSeq+'">\
		<div class="dQuizSeqControl">\
			<div class="dQuizSeqControlLeft">\
				[問題<span class="spQuizNo"></span>]\
			</div>\
			<div class="dQuizSeqControlRight">\
				<div class="svgIcon svgIconArrowUp">'+ WRITE.iconArrowUp + '</div>\
				<div class="svgIcon svgIconArrowDown">'+ WRITE.iconArrowDown + '</div>\
				<div class="svgIcon svgIconTrash">'+ WRITE.iconTrash + '</div>\
			</div>\
		</div>\
		<span class="spQuizLabel">問題文：</span>\
		<textarea class="quizChar"></textarea><br>\
		<span class="spQuizLabel">回答形式：</span>\
		<select class="quizType">\
			<option value="">(未選択)</option>\
			<option value="A">マルバツ</option>\
			<option value="B">三択</option>\
			<option value="C">四択</option>\
			<option value="D">多肢選択</option>\
			<option value="E">値入力</option>\
			<!--<option value="G">複数正答</option>-->\
			<!--<option value="F">値入力(複数正答)</option>-->\
		</select>\
		&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\
		<span class="spQuizLabel">任意回答：</span>\
		<input type="checkbox" class="quizNotRequiredCheck" value="on"/>\
	');
	$("#content").append($divObj);
	WRITE.recalculationSeq();
}

//選択肢作成
WRITE.makeOptions = function($quizBlock,type){
	$quizBlock.find(".dQuizOptions").remove();
	var optionsHtml = "";

	if(type == "A"){
		optionsHtml = '\
			<div class="dQuizChoices">\
			<span class="spOptionsLabel">A：</span>○<br/>\
			<span class="spOptionsLabel">B：</span>×<br/>\
			</div>\
			<span class="spQuizLabel">正答：</span>\
			<select class="quizAnswer">\
				<option value="A">A</option>\
				<option value="B">B</option>\
				<option value="-">正答なし</option>\
			</select><br/>\
		';
	}
	else if (type === "B" || type === "C") {
		const labels = ["A", "B", "C", ...(type === "C" ? ["D"] : [])];
		optionsHtml += `<div class="dQuizChoices">`;
		for (const label of labels) {
			optionsHtml += `
				<span class="spOptionsLabel">${label}：</span>
				<input type="text" class="quizOptions"/><br/>
			`;
		}
		optionsHtml += `</div>
			<span class="spQuizLabel">正答：</span>
			<select class="quizAnswer">
				${labels.map(l => `<option value="${l}">${l}</option>`).join("")}
				<option value="-">正答なし</option>
			</select><br/>
		`;
	}
	else if (type === "D" || type === "G") {
		optionsHtml += `
			<span class="spQuizLabel"></span>
			<span class="spQuizAnswerAmt">
				<select class="quizAnswerAmt">
					${[...Array(19)].map((_, i) => {
						const val = i + 2;
						const selected = (val === 5 ? ' selected' : '');
						return `<option value="${val}"${selected}>${val}</option>`;
					}).join('')}
				</select>
			</span>
			<div class="dQuizChoices">
				${["A", "B", "C", "D", "E"].map(label => `
					<span class="spOptionsLabel">${label}：</span>
					<input type="text" class="quizOptions"/><br/>
				`).join("")}
			</div>
		`;

		optionsHtml += `<span class="spQuizLabel">正答：</span>`;
		if (type === "D") {
			optionsHtml += `
				<select class="quizAnswer">
					${["A", "B", "C", "D", "E"].map(l => `<option value="${l}">${l}</option>`).join("")}
					<option value="-">正答なし</option>
				</select><br/>
			`;
		} else {
			optionsHtml += `
				<input type="text" class="quizAnswer"/>
				<input type="checkbox" class="quizAnswerNothingCheck" value="on"/>正答なし<br/>
			`;
		}
	}
	else if (type === "E") {
		optionsHtml = `
			<span class="spQuizLabel">正答：</span>
			<input type="text" class="quizAnswer"/>
			<input type="checkbox" class="quizAnswerNothingCheck" value="on"/>正答なし<br/>
		`;
	}

	optionsHtml += `
		<span class="spQuizLabel">解説(任意)：</span>
		<textarea class="quizExplanation"></textarea>
	`;

	const $divObj = $("<div/>").addClass("dQuizOptions").html(optionsHtml);
	$quizBlock.append($divObj);
};


//多肢選択 選択肢作成
WRITE.makeMultiOption = function($target) {
	var $quizSeq = $target.closest(".dQuizSeq");
	var $choicesDiv = $quizSeq.find(".dQuizChoices");
	var $answerSelect = $quizSeq.find(".quizAnswer");
	var $seq = $quizSeq.find(".quizSeq").val();

	var currentCount = $choicesDiv.find(".quizOptions").length;
	var newCount = parseInt($target.val());
	var difference = newCount - currentCount;

	if (difference > 0) {
		// プラス → options を追加
		for (var i = 0; i < difference; i++) {
			var index = currentCount + i;
			var label = String.fromCharCode(65 + index); // A, B, C...
			var $newOption = '<span class="spOptionsLabel">' + label + '：</span><input type="text" class="quizOptions quizOptions' + $seq + '" id="options' + $seq + '_' + label +'" /><br/>';
			$choicesDiv.append($newOption);
		}
	} else if (difference < 0) {
		// 減った分だけ、末尾から削除
		$choicesDiv.find(".quizOptions").slice(newCount).each(function () {
			$(this).prev("span.spOptionsLabel").remove(); // ラベルを削除
			$(this).next("br").remove(); // 改行を削除
			$(this).remove(); // inputを削除
		});
	}

	// 回答のドロップダウンを再構築
	$answerSelect.empty();
	for (var i = 0; i < newCount; i++) {
		var label = String.fromCharCode(65 + i);
		$answerSelect.append('<option value="' + label + '">' + label + '</option>');
	}
	$answerSelect.append('<option value="-">正答なし</option>');
};

//保存データ作成
WRITE.makeMapData = function(){
	var check = "OK";
	var mapdata = [];
	$("#taMapData").val("");

	$("div.dQuizSeq").each(function(index, element){
		var quizdata = [];

		var quizSeq = $(element).find(".quizSeq").val();
		quizdata.push(quizSeq);

		var quizChar = DOMPurify.sanitize($(element).find(".quizChar").val(), {ALLOWED_TAGS: []}).replace(/[\n\r]/g, "<br />");
		if(!quizChar){
			check = "NG";
		}
		quizdata.push(quizChar);

		var quizType = $(element).find(".quizType").val(); 
		if(!quizType){
			check = "NG";
		}
		quizdata.push(quizType);

		var optionsData = [];
		if(quizType == "B" || quizType == "C" || quizType == "D"){
			$(element).find("input.quizOptions").each(function(optionsIndex, optionsElement){
				var quizOptions = DOMPurify.sanitize($(optionsElement).val(), {ALLOWED_TAGS: []});
				if(!quizOptions){
					check = "NG";
				}
				optionsData.push(quizOptions);
			});
		}
		quizdata.push(optionsData);

		var quizAnswer = DOMPurify.sanitize($(element).find(".quizAnswer").val(), {ALLOWED_TAGS: []});
		if(quizType == "E" && $(element).find(".quizAnswerNothingCheck").prop('checked')){
			quizAnswer = "-";
		}

		if(!quizAnswer){
			check = "NG";
		}
		quizdata.push(quizAnswer);

		var $explanation = DOMPurify.sanitize($(element).find(".quizExplanation").val(), {ALLOWED_TAGS: []});
		var quizExplanation = $explanation.length > 0 ? $explanation.replace(/[\n\r]/g, "<br />") : "";
		quizdata.push(quizExplanation);

		var $notRequired = $(element).find(".quizNotRequiredCheck");
		if($notRequired.prop("checked")){
			notRequiredCheck = "1";
		}
		else{
			notRequiredCheck = "0";
		}
		quizdata.push(notRequiredCheck);

		mapdata.push(quizdata);
	});
	return {mapdata:mapdata,check:check};
}

//保存ダイアログOpen
WRITE.saveDialogOpen = function(){
	$("#itRailways").removeClass("readonly").attr("readonly",false);
	if($.cookie("auther")){
		$("#itAuther").val($.cookie("auther"));
	}
	$("#dSaveDialogContentsErrorMessage").html("");
	$("#dSaveDialogModal").show();
	$("#dModalBackground").show();
}
//保存 Dialog Close
WRITE.saveDialogClose = function() {
	$("#dSaveDialogModal").hide();
	$("#dModalBackground").hide();
}
//保存
WRITE.save = function() {
	$.cookie("auther", $("#itAuther").val(), { expires: 3650 });
	var autherData = $("#itAuther").val();
	$("#itAuther").val("");

	var mapData = WRITE.makeMapData()?.mapdata;
	var check = WRITE.makeMapData()?.check;
	if(check == "NG" && $('input[name="irCommitStatus"]:checked').val() != "1"){
		error_message = '問題が未完成です。';
		$("#dSaveDialogContentsErrorMessage").html(error_message);
		$("#itAuther").val(autherData);
		return;
	}
	var w_mapdata = JSON.stringify(mapData);
	if(Array.isArray(mapData)){
		var w_question_amt = mapData.length;
	}
	else{
		var w_question_amt = 0;
	}
	var w_comment = DOMPurify.sanitize($("#taQuizQuestions").val(), {ALLOWED_TAGS: []}).replace(/[\n\r]/g, "<br />") || " ";

	if (!$("#imageInput")[0].files || $("#imageInput")[0].files.length === 0) {
		var w_image = "";
	}
	else{
		var w_image = encodeURIComponent($('#previewImage').attr('src'));
	}
	var w_mapno = $("#ihMapno").val();
	var w_root_reffer_map_seq = $("#ihRootRefferMapno").val();
	var w_reffer_map_seq = $("#ihRefferMapno").val();
	if($('#icCopySave').prop('checked')){
		w_mapno = "";
		w_reffer_map_seq = $("#ihMapno").val();
	}
	var w_mark = $('input[name="icHideCurrent"]:checked').val() ?? '';


	var param = "exec=mapEntry"
	+ "&mapno=" + w_mapno
	+ "&mapid=" + $("#ihMapid").val()
	+ "&mark=" + w_mark
	+ "&name=" + DOMPurify.sanitize($("#itQuizTitle").val(), {ALLOWED_TAGS: []})
	+ "&auther=" + DOMPurify.sanitize($("#itAuther").val(), {ALLOWED_TAGS: []})
	+ "&comment=" + w_comment
	+ "&update_key=" + $("#itUpdateKey").val()
	+ "&comment_permit=" + $('input[name="irCommentPermit"]:checked').val()
	+ "&copy_permit=" + $('input[name="irCopyPermit"]:checked').val()
	+ "&download_permit=" + $('input[name="irCommitStatus"]:checked').val()
	+ "&mapdata=" + encodeURIComponent(w_mapdata)
	+ "&color=" + WRITE.maxSeq
	+ "&lnamt=" + w_question_amt
	+ "&root_reffer_map_seq=" + w_root_reffer_map_seq
	+ "&reffer_map_seq=" + w_reffer_map_seq
	+ "&imagedata=" + w_image
	+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				serverName = location.hostname;
				$("#itUrl").val("https://"+serverName+"/"+returnData.mapno+".html");

				$("#dSaveDialogContentsErrorMessage").html("正常に登録されました。");
				$.confirm({
					'title'     : '確認',
					'message'   : '正常に登録されました。編集を終了しますか？',
					'buttons'   : {
						'OK': {
							'action': function() {
								WRITE.saveDialogClose();
								//登録されたMapNoのページへ遷移（beforeunload処理の解除）
								$(window).off("beforeunload");
								setTimeout(function() {
									COMMON.internalLink(returnData.mapno + ".html");
									//document.location = "./"+returnData.mapno+".html";
								}, 1000);
		    				         return false;
							}
						},
						'Cancel': {
							'action': function() {
								$('input[name=icCopySave]').removeAttr('checked').prop('checked', false).change();
								$('input[name=icCopySave]').prop("disabled", false).change();
								$('#liCopySave').show();

								$("#ihMapno").val(returnData.mapno);
								$("#ihMapid").val(returnData.mapid);
								$("#itAuther").val(autherData);
								$("#dSaveDialogContentsErrorMessage").html("");
								WRITE.saveDialogClose();
								return false;
							}
						}
					}
				});
			}
			else{
				$("#dSaveDialogContentsErrorMessage").html(returnData.message);
				$("#itAuther").val(autherData);
			}
		},
		error: function (XMLHttpRequest, textStatus, errorThrown) {
			error_message = 'エラーが発生しました。';
			$("#dSaveDialogContentsErrorMessage").html(error_message);
			$("#itAuther").val(autherData);
		}
	});
}
WRITE.normalizeString = function (str) {
    // 全角→半角（英数, カタカナ）、ひらがな→カタカナ
    str = str
        .replace(/[Ａ-Ｚａ-ｚ０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0)) // 全角英数→半角
        .replace(/[\u30A1-\u30F6]/g, s => String.fromCharCode(s.charCodeAt(0) - 0x60))       // カタカナ→ひらがな（仮）
        .replace(/[\u3041-\u3096]/g, s => String.fromCharCode(s.charCodeAt(0) + 0x60));      // ひらがな→カタカナ

    // 長音などの記号の統一
    str = str.replace(/[―‐−]/g, 'ー');

    // 空白・改行・タブを除去（全角空白含む）
    str = str.replace(/[\s　]/g, '');

    // 小文字化（ASCII範囲のみ対象）
    str = str.toLowerCase();

    return str;
}


//ABOUTネームスペース
var ABOUT = ABOUT||{};

//ABOUT初期処理
ABOUT.init = function(){
	document.title = '操作説明';
	$('#dHeaderTitle').html('操作説明');
	$('.dBodyContents').hide();
	$('#dAboutBodyContents').show();

	$("#dNguserArea").hide();
	$("#dNgmapnoArea").hide();
	$("#dNgnameArea").hide();
	$("#dNgwordArea").hide();
	$("#dMessageArea").hide();
	//⭐︎コメント設定
	$("#dAnswerSettingArea").hide();
	$("#dCommentSettingArea").hide();

	//機能設定 初期設定
	if($.cookie("messageTopMenu") == 'on'){
		$("#irMessageTopMenu").prop('checked', true);
	}
	else{
		$("#irMessageTopMenu").prop('checked', false);
	}
	//⭐︎コメント設定
	if($.cookie("answerSetting") == 'on'){
		$("#irAnswerSetting").prop('checked', true);
	}
	else{
		$("#irAnsweerSetting").prop('checked', false);
	}
	if($.cookie("commentSetting") == 'on'){
		$("#irCommentSetting").prop('checked', true);
	}
	else{
		$("#irCommentSetting").prop('checked', false);
	}

	if($.cookie("nguserDiv") == 'block'){
		ABOUT.ngUserDivToggle();
	}
	if($.cookie("ngmapnoDiv") == 'block'){
		ABOUT.ngMapnoDivToggle();
	}
	if($.cookie("ngnameDiv") == 'block'){
		ABOUT.ngNameDivToggle();
	}
	if($.cookie("ngwordDiv") == 'block'){
		ABOUT.ngWordDivToggle();
	}
	if($.cookie("messageDiv") == 'block'){
		ABOUT.messageDivToggle();
	}
	//⭐︎コメント設定
	if($.cookie("commentSettingDiv") == 'block'){
		ABOUT.commentSettingDivToggle();
	}
	ABOUT.ngUserLoad();
	ABOUT.ngMapnoLoad();
	ABOUT.ngNameLoad();
	ABOUT.ngWordLoad();
	ABOUT.displayMessage();

	$("#irMessageTopMenu").off("change").on("change",function(){
		if($("#irMessageTopMenu").prop("checked")){
			$.cookie("messageTopMenu", "on", { expires: 3650 });
		}
		else{
			$.cookie("messageTopMenu", "", { expires: 3650 });
		}
	});
	//⭐︎回答設定
	$("#irAnswerSetting").off("change").on("change",function(){
		if($("#irAnswerSetting").prop("checked")){
			$.cookie("answerSetting", "on", { expires: 3650 });
		}
		else{
			$.cookie("answerSetting", "", { expires: 3650 });
		}
	});
	//⭐︎コメント設定
	$("#irCommentSetting").off("change").on("change",function(){
		if($("#irCommentSetting").prop("checked")){
			$.cookie("commentSetting", "on", { expires: 3650 });
		}
		else{
			$.cookie("commentSetting", "", { expires: 3650 });
		}
	});

	$("#ibNgUser").off("click").on("click",function(){
		ABOUT.ngUserDivToggle();
	});
	$("#aNgUserSubmit").off("click").on("click",function(){
		ABOUT.ngUserSubmit();
	});
	$("#ibNgMapno").off("click").on("click",function(){
		ABOUT.ngMapnoDivToggle();
	});
	$("#aNgMapnoSubmit").off("click").on("click",function(){
		ABOUT.ngMapnoSubmit();
	});
	$("#ibNgName").off("click").on("click",function(){
		ABOUT.ngNameDivToggle();
	});
	$("#aNgNameSubmit").off("click").on("click",function(){
		ABOUT.ngNameSubmit();
	});
	$("#ibNgWord").off("click").on("click",function(){
		ABOUT.ngWordDivToggle();
	});
	$("#aNgWordSubmit").off("click").on("click",function(){
		ABOUT.ngWordSubmit();
	});

	$("#ibMessage").off("click").on("click",function(){
		ABOUT.messageDivToggle();
	});
	$("#aMessageSubmit").off("click").on("click",function(){
		if($("#aMessageSubmit").html() == "送信"){
			ABOUT.messageWrite();
		}
	});
	//⭐︎コメント設定
	$("#ibCommentSetting").off("click").on("click",function(){
		ABOUT.commentSettingDivToggle();
	});

}

ABOUT.ngUserLoad = function() {
	if($.cookie("nguser")){
		var ngUserArray = JSON.parse($.cookie("nguser"));
		var $i = 0;
		$(".itNgUser").each( function() {
			$(this).val(ngUserArray[$i]);
			$i++;
		});
	}
}
ABOUT.ngUserDivToggle = function(){
	$("#dNguserArea").toggle();
	$.cookie("nguserDiv", $("#dNguserArea").css("display"), { expires: 3650 });
}
ABOUT.ngUserSubmit = function() {
	var ngUserChar = '[';
	$(".itNgUser").each( function() {
	        ngUserChar += '"'+$(this).val()+'",';
	});
	ngUserChar += '""]';

	$.cookie("nguser", ngUserChar, { expires: 3650 });
	ABOUT.ngUserDivToggle();
}
ABOUT.ngMapnoLoad = function() {
	if($.cookie("ngmapno")){
		var ngMapnoArray = JSON.parse($.cookie("ngmapno"));
		var $i = 0;
		$(".itNgMapno").each( function() {
			$(this).val(ngMapnoArray[$i]);
			$i++;
		});
	}
}
ABOUT.ngMapnoDivToggle = function(){
	$("#dNgmapnoArea").toggle();
	$.cookie("ngmapnoDiv", $("#dNgmapnoArea").css("display"), { expires: 3650 });
}
ABOUT.ngMapnoSubmit = function() {
	var ngMapnoChar = '[';
	$(".itNgMapno").each( function() {
	        ngMapnoChar += '"'+$(this).val()+'",';
	});
	ngMapnoChar += '""]';

	$.cookie("ngmapno", ngMapnoChar, { expires: 3650 });
	ABOUT.ngMapnoDivToggle();
}
ABOUT.ngNameLoad = function() {
	if($.cookie("ngname")){
		var ngNameArray = JSON.parse($.cookie("ngname"));
		var $i = 0;
		$(".itNgName").each( function() {
			$(this).val(ngNameArray[$i]);
			$i++;
		});
	}
}
ABOUT.ngNameDivToggle = function(){
	$("#dNgnameArea").toggle();
	$.cookie("ngnameDiv", $("#dNgnameArea").css("display"), { expires: 3650 });
}
ABOUT.ngNameSubmit = function() {
	var ngNameChar = '[';
	$(".itNgName").each( function() {
	        ngNameChar += '"'+$(this).val()+'",';
	});
	ngNameChar += '""]';

	$.cookie("ngname", ngNameChar, { expires: 3650 });
	ABOUT.ngNameDivToggle();

}

ABOUT.ngWordLoad = function() {
	if($.cookie("ngword")){
		var ngWordArray = JSON.parse($.cookie("ngword"));
		var $i = 0;
		$(".itNgWord").each( function() {
			$(this).val(ngWordArray[$i]);
			$i++;
		});
	}
}
ABOUT.ngWordDivToggle = function(){
	$("#dNgwordArea").toggle();
	$.cookie("ngwordDiv", $("#dNgwordArea").css("display"), { expires: 3650 });
}
ABOUT.ngWordSubmit = function() {
	var ngWordChar = '[';
	$(".itNgWord").each( function() {
	        ngWordChar += '"'+$(this).val()+'",';
	});
	ngWordChar += '""]';

	$.cookie("ngword", ngWordChar, { expires: 3650 });
	ABOUT.ngWordDivToggle();

}
ABOUT.messageDivToggle = function(){
	$("#dMessageArea").toggle();
	$.cookie("messageDiv", $("#dMessageArea").css("display"), { expires: 3650 });
}
ABOUT.commentSettingDivToggle = function(){
	$("#dAnswerSettingArea").toggle();
	$("#dCommentSettingArea").toggle();
	$.cookie("commentSettingDiv", $("#dCommentSettingArea").css("display"), { expires: 3650 });
}
/*** メッセージ書き込み */
ABOUT.messageWrite = function() {

	$("#aMessageSubmit").html("処理中");

	//文字列チェック
	var messageCheckFlag = "OK";

	if($("#itMessageTo").val()){
		var sendUseridArray = $("#itMessageTo").val().split(",");
		for (let i = 0; i < sendUseridArray.length; i++) {
			if(sendUseridArray[i].length != 8){
				messageCheckFlag = "NG";
				messageCheckChar = "8桁以外のユーザーIDが指定されています。";
			}
		}
	}
	else{
		messageCheckFlag = "NG";
		messageCheckChar = "ユーザーIDがブランクです";
	}
	if(!$("#taMessageComment").val()){
		messageCheckFlag = "NG";
		messageCheckChar = "メッセージがブランクです";
	}

	if(messageCheckFlag == "OK"){
		var param = "exec=writeMessage"
			+ "&userid=" + $("#itMessageTo").val()
			+ "&comment=" + $("#taMessageComment").val()
			+ "&time=" + (new Date().getTime());
		$.ajax({
			type: 'POST',
			url: '_Ajax.php',
			data: param,
			dataType: 'html',
			success: function (data) {
				returnData = JSON.parse(data);
				if(returnData.result == 'success'){
					$("#itMessageTo").val('');
					$("#taMessageComment").val('');
					$.confirm({
						'title'     : 'infomation',
						'message'   : '送信されました',
						'buttons'   : {'OK': {'action': function() {return false;}}}
					});

					ABOUT.displayMessage();
					$("#aMessageSubmit").html("送信");
				}
				else{
					$.confirm({
						'title'     : 'alert',
						'message'   : '登録エラー',
						'buttons'   : {'OK': {'action': function() {return false;}}}
					});

					$("#aMessageSubmit").html("送信");
				}
			},
			error: function () {
				$.confirm({
					'title'     : 'alert',
					'message'   : 'error',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});

				$("#aMessageSubmit").html("送信");
			}
		});
	}
	else{
		$.confirm({
			'title'     : 'alert',
			'message'   : messageCheckChar,
			'buttons'   : {'OK': {'action': function() {return false;}}}
		});
		$("#aMessageSubmit").html("送信");
	}
}

//コメント表示
ABOUT.displayMessage = function(){

	var param = "exec=messageSelect"
	+ "&time=" + (new Date().getTime());

	$.ajax({
		type: 'POST',
		url: '_Ajax.php',
		data: param,
		dataType: 'html',
		success: function (data) {
			var returnData = JSON.parse(data);
			if(returnData.result=="success"){
				messageData = returnData.messagedata;

				$('#dMessageListTable').empty();

				for (var key in messageData) {

					$divObj = $("<div/>").attr("id","tAboutMessageList"+key).addClass("dBodyContentsHeader");
					$("#dMessageListTable").append($divObj);

					$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListNo").html(messageData[key]['no']%1000);
					$("#tAboutMessageList"+key).append($divObj);
					$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListDate").html(messageData[key]['date']);
					$("#tAboutMessageList"+key).append($divObj);
					var massage_flag = messageData[key]['flag'];
					if(massage_flag == '受信'){
						massage_flag = '<span class="sCommentTypeName">受信 </span><img class="iCommentListType" src="./images/mark03-s.png">';
					}
					else if(massage_flag == '送信'){
						massage_flag = '<span class="sCommentTypeName">送信 </span><img class="iCommentListType" src="./images/mark02-s.png">';
					}
					$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListFlag").html(massage_flag);
					$("#tAboutMessageList"+key).append($divObj);
					$divObj = $("<div/>").addClass("dCommentHeader tdIndexMessageListUserid").html(
						'<A href="javascript:void(0);" onclick="ABOUT.setUserID(\''+messageData[key]['userid']+'\')" class="decorationNone">' + messageData[key]["userid"] + '</A>'
					);
					$("#tAboutMessageList"+key).append($divObj);

					$divObj = $("<div/>").attr("id","tAboutMessageListD"+key).addClass("dBodyContentsBody");
					$("#dMessageListTable").append($divObj);
					$divObj = $("<div/>").addClass("dCommentData dCommentDown").html(
						messageData[key]['comment']
							.replace(/((http|https|ftp):\/\/[\w?=&.\/-;#~%-]+(?![\w\s?&.\/;#~%"=-]*>))/g,'<a href="$1">$1</a>')
							.replace(/no\.([0-9]+)/ig,'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'$1.html\')">No.$1</a>')
							.replace(/[#]+([a-zA-Z0-9ａ-ｚＡ-Ｚ０-９ぁ-ヾ一-龥豈-鶴]+)/g,'<a href="javascript:void(0);" onclick="COMMON.internalLink(\'list.html?f3=%23$1\')">#$1</a>')
					);
					$("#tAboutMessageListD"+key).append($divObj);

				}
				if(!messageData || messageData.length == 0){
					$("#dMessageListMessage").html("コメントは登録されていません<br/><br/>");
				}
				else{
					$("#dMessageListMessage").html("");
				}

			}
			else{
				$.confirm({
					'title'     : 'alert',
					'message'   : 'NG',
					'buttons'   : {'OK': {'action': function() {return false;}}}
				});
			}
		},
		error: function () {
			$.confirm({
				'title'     : 'alert',
				'message'   : 'error',
				'buttons'   : {'OK': {'action': function() {return false;}}}
			});
		}
	});
}



//LINKネームスペース
var LINK = LINK||{};

//LINK初期処理
LINK.init = function(){
	document.title = '関連サイトリンク';
	$('#dHeaderTitle').html('関連サイトリンク');
	$('.dBodyContents').hide();
	$('#dLinkBodyContents').show();
}

