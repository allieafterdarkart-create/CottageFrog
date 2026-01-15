(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [
		{name:"cottage frog_atlas_1", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_2", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_3", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_4", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_5", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_6", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_7", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_8", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_9", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_10", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_11", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_12", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_13", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_14", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_15", frames: [[0,0,1024,768],[0,770,1024,768]]},
		{name:"cottage frog_atlas_16", frames: [[1026,0,700,700],[0,0,1024,768]]}
];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.currentSoundStreamInMovieclip;
	this.soundStreamDuration = new Map();
	this.streamSoundSymbolsList = [];

	this.gotoAndPlayForStreamSoundSync = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.gotoAndPlay = function(positionOrLabel){
		this.clearAllSoundStreams();
		var pos = this.timeline.resolve(positionOrLabel);
		if (pos != null) { this.startStreamSoundsForTargetedFrame(pos); }
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		this.clearAllSoundStreams();
		this.startStreamSoundsForTargetedFrame(this.currentFrame);
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
		this.clearAllSoundStreams();
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
		this.clearAllSoundStreams();
	}
	this.startStreamSoundsForTargetedFrame = function(targetFrame){
		for(var index=0; index<this.streamSoundSymbolsList.length; index++){
			if(index <= targetFrame && this.streamSoundSymbolsList[index] != undefined){
				for(var i=0; i<this.streamSoundSymbolsList[index].length; i++){
					var sound = this.streamSoundSymbolsList[index][i];
					if(sound.endFrame > targetFrame){
						var targetPosition = Math.abs((((targetFrame - sound.startFrame)/lib.properties.fps) * 1000));
						var instance = playSound(sound.id);
						var remainingLoop = 0;
						if(sound.offset){
							targetPosition = targetPosition + sound.offset;
						}
						else if(sound.loop > 1){
							var loop = targetPosition /instance.duration;
							remainingLoop = Math.floor(sound.loop - loop);
							if(targetPosition == 0){ remainingLoop -= 1; }
							targetPosition = targetPosition % instance.duration;
						}
						instance.loop = remainingLoop;
						instance.position = Math.round(targetPosition);
						this.InsertIntoSoundStreamData(instance, sound.startFrame, sound.endFrame, sound.loop , sound.offset);
					}
				}
			}
		}
	}
	this.InsertIntoSoundStreamData = function(soundInstance, startIndex, endIndex, loopValue, offsetValue){ 
 		this.soundStreamDuration.set({instance:soundInstance}, {start: startIndex, end:endIndex, loop:loopValue, offset:offsetValue});
	}
	this.clearAllSoundStreams = function(){
		this.soundStreamDuration.forEach(function(value,key){
			key.instance.stop();
		});
 		this.soundStreamDuration.clear();
		this.currentSoundStreamInMovieclip = undefined;
	}
	this.stopSoundStreams = function(currentFrame){
		if(this.soundStreamDuration.size > 0){
			var _this = this;
			this.soundStreamDuration.forEach(function(value,key,arr){
				if((value.end) == currentFrame){
					key.instance.stop();
					if(_this.currentSoundStreamInMovieclip == key) { _this.currentSoundStreamInMovieclip = undefined; }
					arr.delete(key);
				}
			});
		}
	}

	this.computeCurrentSoundStreamInstance = function(currentFrame){
		if(this.currentSoundStreamInMovieclip == undefined){
			var _this = this;
			if(this.soundStreamDuration.size > 0){
				var maxDuration = 0;
				this.soundStreamDuration.forEach(function(value,key){
					if(value.end > maxDuration){
						maxDuration = value.end;
						_this.currentSoundStreamInMovieclip = key;
					}
				});
			}
		}
	}
	this.getDesiredFrame = function(currentFrame, calculatedDesiredFrame){
		for(var frameIndex in this.actionFrames){
			if((frameIndex > currentFrame) && (frameIndex < calculatedDesiredFrame)){
				return frameIndex;
			}
		}
		return calculatedDesiredFrame;
	}

	this.syncStreamSounds = function(){
		this.stopSoundStreams(this.currentFrame);
		this.computeCurrentSoundStreamInstance(this.currentFrame);
		if(this.currentSoundStreamInMovieclip != undefined){
			var soundInstance = this.currentSoundStreamInMovieclip.instance;
			if(soundInstance.position != 0){
				var soundValue = this.soundStreamDuration.get(this.currentSoundStreamInMovieclip);
				var soundPosition = (soundValue.offset?(soundInstance.position - soundValue.offset): soundInstance.position);
				var calculatedDesiredFrame = (soundValue.start)+((soundPosition/1000) * lib.properties.fps);
				if(soundValue.loop > 1){
					calculatedDesiredFrame +=(((((soundValue.loop - soundInstance.loop -1)*soundInstance.duration)) / 1000) * lib.properties.fps);
				}
				calculatedDesiredFrame = Math.floor(calculatedDesiredFrame);
				var deltaFrame = calculatedDesiredFrame - this.currentFrame;
				if((deltaFrame >= 0) && this.ignorePause){
					cjs.MovieClip.prototype.play.call(this);
					this.ignorePause = false;
				}
				else if(deltaFrame >= 2){
					this.gotoAndPlayForStreamSoundSync(this.getDesiredFrame(this.currentFrame,calculatedDesiredFrame));
				}
				else if(deltaFrame <= -2){
					cjs.MovieClip.prototype.stop.call(this);
					this.ignorePause = true;
				}
			}
		}
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.basket = function() {
	this.initialize(ss["cottage frog_atlas_16"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.cottagewall = function() {
	this.initialize(ss["cottage frog_atlas_1"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.counter = function() {
	this.initialize(ss["cottage frog_atlas_1"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.cupandtea = function() {
	this.initialize(ss["cottage frog_atlas_2"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtains = function() {
	this.initialize(ss["cottage frog_atlas_2"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.fire = function() {
	this.initialize(ss["cottage frog_atlas_3"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.frogarm = function() {
	this.initialize(ss["cottage frog_atlas_3"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.frogdrinking = function() {
	this.initialize(ss["cottage frog_atlas_4"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.froggirlrocker = function() {
	this.initialize(ss["cottage frog_atlas_4"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.herbs = function() {
	this.initialize(ss["cottage frog_atlas_5"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hotpad = function() {
	this.initialize(ss["cottage frog_atlas_5"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.kitchensink = function() {
	this.initialize(ss["cottage frog_atlas_6"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.knocking = function() {
	this.initialize(ss["cottage frog_atlas_6"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.lamp = function() {
	this.initialize(ss["cottage frog_atlas_7"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.mug = function() {
	this.initialize(ss["cottage frog_atlas_7"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.picture = function() {
	this.initialize(ss["cottage frog_atlas_8"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.picturepngcopy = function() {
	this.initialize(ss["cottage frog_atlas_8"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.plantshelf = function() {
	this.initialize(ss["cottage frog_atlas_9"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.potholdercover = function() {
	this.initialize(ss["cottage frog_atlas_9"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.potholder = function() {
	this.initialize(ss["cottage frog_atlas_10"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.pouringtea = function() {
	this.initialize(ss["cottage frog_atlas_10"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.saucer = function() {
	this.initialize(ss["cottage frog_atlas_11"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.shock = function() {
	this.initialize(ss["cottage frog_atlas_11"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.stoveon = function() {
	this.initialize(ss["cottage frog_atlas_12"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.stove = function() {
	this.initialize(ss["cottage frog_atlas_12"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.table = function() {
	this.initialize(ss["cottage frog_atlas_13"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.teapotinsink = function() {
	this.initialize(ss["cottage frog_atlas_13"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.teapotoncounter = function() {
	this.initialize(ss["cottage frog_atlas_14"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.water = function() {
	this.initialize(ss["cottage frog_atlas_14"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.wood = function() {
	this.initialize(ss["cottage frog_atlas_15"]);
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.yarninonehand = function() {
	this.initialize(ss["cottage frog_atlas_15"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.yarn = function() {
	this.initialize(ss["cottage frog_atlas_16"]);
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();
// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Tween4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.yarn();
	this.instance.setTransform(-512,-384);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-512,-384,1024,768);


(lib.Tween3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.yarn();
	this.instance.setTransform(-512,-384);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-512,-384,1024,768);


(lib.Tween2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.frogarm();
	this.instance.setTransform(-512,-384);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-512,-384,1024,768);


(lib.Tween1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.froggirlrocker();
	this.instance.setTransform(-512,-384);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-512,-384,1024,768);


(lib.turnOff = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,153,204,0.639)").ss(8,1,1).p("AAAD+IkJjCIBlk5IFJAAIBlE5g");
	this.shape.setTransform(26.625,25.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,153,255,0.008)").s().p("AkJA8IBlk5IFJAAIBlE5IkKDBg");
	this.shape_1.setTransform(26.625,25.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-4,61.3,58.7);


(lib.stovenob = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,153,204,0.639)").ss(8,1,1).p("ACdC6IkJAZIhqj0IDIixIDlCIg");
	this.shape.setTransform(21.475,21.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,153,255,0.008)").s().p("AjWghIDIixIDlCIIg6EDIkJAag");
	this.shape_1.setTransform(21.475,21.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-4,51,50.1);


(lib._return = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,153,204,0.537)").ss(6,1,1).p("AE2DgImSBzIjplbIEDlKIGICRg");
	this.shape.setTransform(32.575,33.85);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,153,255,0.047)").s().p("AlFgIIEDlKIGICRIgQGiImSBxg");
	this.shape_1.setTransform(32.575,33.85);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-3,71.2,73.7);


(lib.play = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.text = new cjs.Text("Play", "96px 'Times New Roman'", "#FF6666");
	this.text.lineHeight = 108;
	this.text.lineWidth = 265;
	this.text.alpha = 0.73725490;
	this.text.parent = this;
	this.text.setTransform(116,20);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("A+xr3MA9jAAAIAAXvMg9jAAAg");
	this.shape.setTransform(197,76);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,102,51,0.761)").s().p("A+xL4IAA3vMA9jAAAIAAXvg");
	this.shape_1.setTransform(197,76);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,153,102,0.761)").s().p("A+xL4IAA3vMA9jAAAIAAXvg");
	this.shape_2.setTransform(197,76);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,153,153,0.761)").s().p("A+xL4IAA3vMA9jAAAIAAXvg");
	this.shape_3.setTransform(197,76);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]}).to({state:[{t:this.shape_2},{t:this.shape},{t:this.text}]},1).to({state:[{t:this.shape_3},{t:this.shape},{t:this.text}]},1).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,396,154);


(lib.lid = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,153,255,0.008)").s().p("Ak+gjIEakbIFjC1Ig+GKImJA+g");
	this.shape.setTransform(31.9,31.925);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,63.8,63.9);


(lib.hotPad = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,153,204,0.639)").ss(8,1,1).p("AD+AAIjCEKIk5hlIAAlJIE5hlg");
	this.shape.setTransform(25.35,26.625);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,153,255,0.008)").s().p("Aj9ClIAAlJIE5hlIDBEJIjBEKg");
	this.shape_1.setTransform(25.35,26.625);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-4,-4,58.7,61.3);


(lib.fire_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.fire();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.fire_1, new cjs.Rectangle(0,0,1024,768), null);


(lib.faucet = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFCCCC").ss(6,1,1).p("ADpEQImHAnIieloIEmkFIFTDHg");
	this.shape.setTransform(31.6,31.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,102,0,0.02)").s().p("Ak8gxIEmkFIFTDHIhVF/ImGAmg");
	this.shape_1.setTransform(31.6,31.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-3,69.3,68.1);


(lib.emptymug = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("#FFCCCC").ss(6,1,1).p("AgMi+IDKBOIgNDxIjqA+IiEjLICSiy");
	this.shape.setTransform(18.95,19.1);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(0,102,0,0.02)").s().p("Ai9gMICRiyIAhAAIDIBOIgMDxIjqA+g");
	this.shape_1.setTransform(18.95,19.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-3,-3,43.9,44.2);


(lib.button2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("ADRAAQAABCg+AvQg9AvhWAAQhWAAg9gvQg9gvAAhCQAAhCA9gvQA9guBWAAQBWAAA9AuQA+AvAABCg");
	this.shape.setTransform(20.85,16);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,255,102,0.008)").s().p("AiTBxQg8gugBhDQABhCA8guQA9gvBWAAQBXAAA8AvQA+AugBBCQABBDg+AuQg8AvhXAAQhWAAg9gvg");
	this.shape_1.setTransform(20.85,16);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,204,0,0.008)").s().p("AiTBxQg8gugBhDQABhCA8guQA9gvBWAAQBXAAA8AvQA+AugBBCQABBDg+AuQg8AvhXAAQhWAAg9gvg");
	this.shape_2.setTransform(20.85,16);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(0,153,51,0.008)").s().p("AiTBxQg8gugBhDQABhCA8guQA9gvBWAAQBXAAA8AvQA+AugBBCQABBDg+AuQg8AvhXAAQhWAAg9gvg");
	this.shape_3.setTransform(20.85,16);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,-1,43.7,34);


(lib.button1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("ADXABQAAACAAACQAAALgDAJAjWANQAAgEAAgEQAAgPAIgO");
	this.shape.setTransform(21.5,16.575);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(51,153,0,0.008)").s().p("AgmCvQhBgFgxglQg+guAAhHIABgNQABgTAGgSQAOgrAogjQBAg3BYgHIASgBIAWABQA/AEAwAkQBAAwAABIIAAAGIgDAXQgLA2gyArQg+A4hZAHIgWAAIgQAAg");
	this.shape_1.setTransform(21.4998,17.55);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("rgba(0,153,0,0.008)").s().p("AgmCvQhBgFgxglQg+guAAhHIABgNQABgTAGgSQAOgrAogjQBAg3BYgHIASgBIAWABQA/AEAwAkQBAAwAABIIAAAGIgDAXQgLA2gyArQg+A4hZAHIgWAAIgQAAg");
	this.shape_2.setTransform(21.4998,17.55);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("rgba(51,153,51,0.008)").s().p("AgmCvQhBgFgxglQg+guAAhHIABgNQABgTAGgSQAOgrAogjQBAg3BYgHIASgBIAWABQA/AEAwAkQBAAwAABIIAAAGIgDAXQgLA2gyArQg+A4hZAHIgWAAIgQAAg");
	this.shape_3.setTransform(21.4998,17.55);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).to({state:[{t:this.shape_2},{t:this.shape}]},1).to({state:[{t:this.shape_3},{t:this.shape}]},1).to({state:[{t:this.shape_1},{t:this.shape}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-1,0,45,35.1);


// stage content:
(lib.cottagefrog = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = false; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {turnOff:1165,knit:0,music:2,drink:241,rocking2:492,kitchen:733,tap:744,water:746,stoveTop:965,burnerOn:1090,counterTop:1313,pourTea:1450,living:1620,ending:1772,"water":749};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0,1,2,240,265,491,731,744,746,962,989,1087,1134,1165,1311,1349,1450,1510,1662,1862,2009];
	this.streamSoundSymbolsList[2] = [{id:"DaytimeForrestBonfire",startFrame:2,endFrame:733,loop:1,offset:0}];
	this.streamSoundSymbolsList[746] = [{id:"WaterPourIntoHalfFullSink",startFrame:746,endFrame:962,loop:1,offset:0}];
	this.streamSoundSymbolsList[1134] = [{id:"KettleWhistleSoundBiblecom1233180335",startFrame:1134,endFrame:1313,loop:1,offset:0}];
	this.streamSoundSymbolsList[1450] = [{id:"WaterPourIntoSurgicalTray",startFrame:1450,endFrame:1619,loop:1,offset:0}];
	this.streamSoundSymbolsList[1862] = [{id:"soundeffectdoorknocksingle200531",startFrame:1862,endFrame:1980,loop:1,offset:0}];
	// timeline functions:
	this.frame_0 = function() {
		this.clearAllSoundStreams();
		 
	}
	this.frame_1 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.playme.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('music');
		});
	}
	this.frame_2 = function() {
		var soundInstance = playSound("DaytimeForrestBonfire",0);
		this.InsertIntoSoundStreamData(soundInstance,2,733,1);
		playSound("_20FallTheSmellOfMushroom");
	}
	this.frame_240 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.DrinkTea.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('drink');
		});
	}
	this.frame_265 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		
		_this.putmugdown.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('rocking');
		});
	}
	this.frame_491 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.putmugdown.on('click', function(){
		/*
		Moves the playhead to the specified frame number in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('rocking2');
		});
	}
	this.frame_731 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.empty.on('click', function(){
		/*
		Moves the playhead to the specified frame number in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('tap');
		});
	}
	this.frame_744 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.water.on('click', function(){
		/*
		Moves the playhead to the specified frame number in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('water');
		});
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.water.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('water');
		});
	}
	this.frame_746 = function() {
		var soundInstance = playSound("WaterPourIntoHalfFullSink",0);
		this.InsertIntoSoundStreamData(soundInstance,746,962,1);
	}
	this.frame_962 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.lidtop.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('stoveTop');
		});
	}
	this.frame_989 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.Nob.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('burnerOn');
		});
	}
	this.frame_1087 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_1134 = function() {
		var soundInstance = playSound("KettleWhistleSoundBiblecom1233180335",0);
		this.InsertIntoSoundStreamData(soundInstance,1134,1313,1);
	}
	this.frame_1165 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.Off.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('counterTop');
		});
	}
	this.frame_1311 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}
	this.frame_1349 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.hotpad.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('pourTea');
		});
	}
	this.frame_1450 = function() {
		var soundInstance = playSound("WaterPourIntoSurgicalTray",0);
		this.InsertIntoSoundStreamData(soundInstance,1450,1619,1);
	}
	this.frame_1510 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.restart.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and continues playback from that frame.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('living');
		});
	}
	this.frame_1662 = function() {
		var _this = this;
		
		
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.restart.on('click', function(){
		/*
		Moves the playhead to the specified frame label in the timeline and stops the movie.
		Can be used on the main timeline or on movie clip timelines.
		*/
		_this.gotoAndPlay('ending');
		});
	}
	this.frame_1862 = function() {
		var soundInstance = playSound("soundeffectdoorknocksingle200531",0);
		this.InsertIntoSoundStreamData(soundInstance,1862,1980,1);
	}
	this.frame_2009 = function() {
		var _this = this;
		/*
		Stop a Movie Clip/Video
		Stops the specified movie clip or video.
		*/
		_this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1).call(this.frame_1).wait(1).call(this.frame_2).wait(238).call(this.frame_240).wait(25).call(this.frame_265).wait(226).call(this.frame_491).wait(240).call(this.frame_731).wait(13).call(this.frame_744).wait(2).call(this.frame_746).wait(216).call(this.frame_962).wait(27).call(this.frame_989).wait(98).call(this.frame_1087).wait(47).call(this.frame_1134).wait(31).call(this.frame_1165).wait(146).call(this.frame_1311).wait(38).call(this.frame_1349).wait(101).call(this.frame_1450).wait(60).call(this.frame_1510).wait(152).call(this.frame_1662).wait(200).call(this.frame_1862).wait(147).call(this.frame_2009).wait(1));

	// knock_symbals
	this.instance = new lib.knocking();
	this.instance.setTransform(673.4,51,0.6898,0.6146,0,0,180);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1868).to({_off:false},0).to({_off:true},24).wait(118));

	// credits
	this.text = new cjs.Text("Thank you all for making tea with me!", "39px 'Times New Roman'", "#006633");
	this.text.lineHeight = 45;
	this.text.lineWidth = 616;
	this.text.parent = this;
	this.text.setTransform(70,286.1);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(255,153,204,0.02)").ss(6,1,1).p("EgxqgGjMBjVAAAIAANHMhjVAAAg");
	this.shape.setTransform(377.875,313.925);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(209,146,133,0.867)").s().p("EgxqAGkIAAtHMBjVAAAIAANHg");
	this.shape_1.setTransform(377.875,313.925);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{text:"Thank you all for making tea with me!"}}]},1633).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{text:"                See you next time!"}}]},149).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{text:"              Wait! Who can that be?!"}}]},105).to({state:[{t:this.shape_1},{t:this.shape},{t:this.text,p:{text:"                  To be continued..."}}]},68).wait(55));

	// misc_credit_stuff
	this.instance_1 = new lib.picture();
	this.instance_1.setTransform(40.6,12.4,1,1,-2.6858);

	this.instance_2 = new lib.fire();
	this.instance_2.setTransform(4,0);

	this.instance_3 = new lib.mug();
	this.instance_3.setTransform(-10,7);

	this.instance_4 = new lib.saucer();
	this.instance_4.setTransform(-12,7);

	this.instance_5 = new lib.lamp();
	this.instance_5.setTransform(-12,-1);

	this.instance_6 = new lib.basket();
	this.instance_6.setTransform(740,459,0.5773,0.5773);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},1620).to({state:[{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1}]},242).wait(148));

	// shock
	this.instance_7 = new lib.shock();
	this.instance_7.setTransform(423,137,0.7474,0.7474);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#6DB688").s().p("AACBQIgQgDQgIgBgKgCQg0gNgIg2IgBgHQADg2A0gSQASgGAQABQAbgGAeARQAwAagJA1QgLA5g6AJIgQABIgFAAg");
	this.shape_2.setTransform(885.3528,422.0441);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_7}]},1887).to({state:[{t:this.shape_2},{t:this.instance_7}]},15).wait(108));

	// final_room
	this.instance_8 = new lib.Tween3("synched",0);
	this.instance_8.setTransform(520,384);

	this.instance_9 = new lib.Tween2("synched",0);
	this.instance_9.setTransform(523,384);

	this.instance_10 = new lib.Tween1("synched",0);
	this.instance_10.setTransform(518,384);

	this.instance_11 = new lib.Tween4("synched",0);
	this.instance_11.setTransform(525.75,383.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_10,p:{rotation:0,x:518,y:384,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523,y:384,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520,y:384,rotation:0,regX:0,regY:0}}]},1620).to({state:[{t:this.instance_10,p:{rotation:0.0551,x:518.35,y:383.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.15,y:384.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.15,y:384,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.111,x:518.65,y:383.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.35,y:384.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.3,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.167,x:519,y:383.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.5,y:384.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.45,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.2221,x:519.35,y:382.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.7,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.6,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.278,x:519.65,y:382.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.85,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.75,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.334,x:520,y:382.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524,y:384.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:520.9,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.3891,x:520.35,y:382.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.2,y:384.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.05,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.445,x:520.65,y:381.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.35,y:384.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.2,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.501,x:521,y:381.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.55,y:384.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.35,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.556,x:521.35,y:381.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.7,y:384.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.5,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.612,x:521.65,y:380.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.9,y:384.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.65,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.668,x:522,y:380.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.05,y:384.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.8,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.723,x:522.35,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.2,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:521.95,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.779,x:522.65,y:380.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.4,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.1,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.835,x:523,y:379.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.55,y:384.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.2,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.89,x:523.35,y:379.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.75,y:384.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.35,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.946,x:523.65,y:379.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.9,y:384.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.5,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.0011,x:524,y:378.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.05,y:384.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.65,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.057,x:524.35,y:378.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.25,y:384.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.8,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.113,x:524.65,y:378.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.4,y:384.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:522.95,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.169,x:525,y:378.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.6,y:384.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.1,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.2241,x:525.35,y:377.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.75,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.25,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.28,x:525.65,y:377.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.95,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.4,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.336,x:526,y:377.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.1,y:385.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.55,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.3911,x:526.35,y:377,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.25,y:385.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.7,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.4471,x:526.7,y:376.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.45,y:385.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:523.85,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.5022,x:527,y:376.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.6,y:385.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.5581,x:527.35,y:376.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.8,y:385.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.15,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.6141,x:527.7,y:375.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.95,y:385.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.3,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.6692,x:528,y:375.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.1,y:385.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.45,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.7252,x:528.35,y:375.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.3,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.6,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.7812,x:528.7,y:375.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.45,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.75,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.8363,x:529,y:374.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.65,y:385.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:524.9,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.8923,x:529.35,y:374.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.8,y:385.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.05,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.9482,x:529.7,y:374.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529,y:385.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.2,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.0034,x:530,y:373.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.15,y:385.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.35,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.0594,x:530.35,y:373.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.3,y:385.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.5,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.1153,x:530.7,y:373.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.5,y:385.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.65,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.1705,x:531,y:373.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.65,y:385.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.8,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.2265,x:531.35,y:372.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.85,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:525.95,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.2816,x:531.7,y:372.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.1,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.3376,x:532,y:372.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.15,y:385.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.25,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.3936,x:532.35,y:372,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.35,y:385.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.4,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.4487,x:532.7,y:371.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.5,y:385.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.55,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.5047,x:533,y:371.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.65,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.5607,x:533.35,y:371.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.85,y:386.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.8,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.6159,x:533.7,y:370.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.05,y:386.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.95,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.6719,x:534,y:370.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.2,y:386.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.1,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.727,x:534.35,y:370.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.35,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.25,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.783,x:534.7,y:370.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.55,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.4,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.8382,x:535,y:369.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.7,y:386.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.55,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.8942,x:535.35,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.9,y:386.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.7,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.9502,x:535.7,y:369.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.05,y:386.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.85,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.0054,x:536,y:368.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.2,y:386.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.0614,x:536.35,y:368.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.4,y:386.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.15,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.1165,x:536.7,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.55,y:386.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.3,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.1726,x:537,y:368.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.75,y:386.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.45,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.2287,x:537.35,y:367.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.9,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.6,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.2838,x:537.7,y:367.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.1,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.75,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.3399,x:538,y:367.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.25,y:386.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.9,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.3951,x:538.35,y:366.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.4,y:386.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.05,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.4511,x:538.7,y:366.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.6,y:386.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.2,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.5063,x:539,y:366.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.75,y:386.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.35,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.5623,x:539.35,y:366.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.95,y:386.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.5,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.6175,x:539.7,y:365.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.1,y:386.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.65,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.6736,x:540,y:365.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.25,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.8,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.7296,x:540.35,y:365.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.45,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.95,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.7848,x:540.7,y:365,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.6,y:387,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.1,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.8409,x:541.05,y:364.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.8,y:387.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.25,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.8961,x:541.35,y:364.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.95,y:387.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.4,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.9522,x:541.7,y:364.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.15,y:387.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.55,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.0074,x:542.05,y:363.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.3,y:387.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.7,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.0635,x:542.35,y:363.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.45,y:387.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.85,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.1188,x:542.7,y:363.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.65,y:387.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.1748,x:543.05,y:363.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.8,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.1,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.2301,x:543.35,y:362.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.25,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.2862,x:543.7,y:362.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.15,y:387.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.4,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.3414,x:544.05,y:362.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.3,y:387.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.55,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.3975,x:544.35,y:361.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.5,y:387.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.7,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.4528,x:544.7,y:361.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.65,y:387.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.85,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.5089,x:545.05,y:361.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.85,y:387.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.5641,x:545.35,y:361.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537,y:387.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.15,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.6202,x:545.7,y:360.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.2,y:387.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.3,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.6756,x:546.05,y:360.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.35,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.45,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.7317,x:546.35,y:360.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.5,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.6,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.7869,x:546.7,y:360,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.7,y:387.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.75,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.8422,x:547.05,y:359.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.85,y:387.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.9,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.8984,x:547.35,y:359.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:538.05,y:387.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.05,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.9546,x:547.7,y:359.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:538.2,y:387.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.2,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.996,x:547.95,y:359,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:538.55,y:387.45,rotation:0.0927,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.35,y:385.9,rotation:0.0289,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.038,x:548.3,y:358.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:538.9,y:386.95,rotation:0.1862,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.55,y:385.75,rotation:0.0577,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.081,x:548.55,y:358.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:539.25,y:386.45,rotation:0.2798,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.7,y:385.65,rotation:0.0866,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.1231,x:548.75,y:358.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:539.6,y:385.95,rotation:0.3733,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.85,y:385.55,rotation:0.1154,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.167,x:549.05,y:358.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:540,y:385.45,rotation:0.4669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.05,y:385.4,rotation:0.1443,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.2084,x:549.3,y:357.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:540.35,y:384.9,rotation:0.5604,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.2,y:385.3,rotation:0.174,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.2515,x:549.6,y:357.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:540.7,y:384.4,rotation:0.654,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.35,y:385.15,rotation:0.2028,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.2944,x:549.9,y:357.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:541.05,y:383.9,rotation:0.7466,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.55,y:385.05,rotation:0.2317,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.3366,x:550.1,y:357.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:541.4,y:383.4,rotation:0.8402,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.7,y:384.95,rotation:0.2605,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.3787,x:550.4,y:357,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:541.75,y:382.9,rotation:0.9338,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.85,y:384.8,rotation:0.2894,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.4218,x:550.65,y:356.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:542.1,y:382.4,rotation:1.0273,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.05,y:384.7,rotation:0.3182,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.4647,x:550.9,y:356.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:542.45,y:381.9,rotation:1.1209,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.2,y:384.6,rotation:0.348,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.5069,x:551.2,y:356.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:542.9,y:381.45,rotation:1.2136,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.35,y:384.45,rotation:0.3768,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.55,x:551.45,y:356.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:543.25,y:380.95,rotation:1.3063,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.55,y:384.35,rotation:0.4057,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.5922,x:551.7,y:355.9,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:543.6,y:380.45,rotation:1.3999,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.7,y:384.25,rotation:0.4345,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.6344,x:551.95,y:355.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:543.95,y:379.9,rotation:1.4934,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.85,y:384.1,rotation:0.4634,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.6774,x:552.2,y:355.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:544.3,y:379.35,rotation:1.587,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.05,y:384,rotation:0.4922,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.7196,x:552.5,y:355.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:544.65,y:378.9,rotation:1.6806,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.2,y:383.9,rotation:0.5219,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.7618,x:552.75,y:355,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:545,y:378.4,rotation:1.7742,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.35,y:383.75,rotation:0.5508,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.8049,x:553,y:354.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:545.35,y:377.9,rotation:1.8669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.55,y:383.65,rotation:0.5796,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.8472,x:553.25,y:354.55,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:545.7,y:377.4,rotation:1.9605,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.7,y:383.5,rotation:0.6085,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.8902,x:553.55,y:354.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:546.1,y:376.9,rotation:2.0541,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.85,y:383.4,rotation:0.6374,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.9315,x:553.8,y:354.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:546.45,y:376.4,rotation:2.1478,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.05,y:383.3,rotation:0.6662,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.9754,x:554.05,y:353.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:546.8,y:375.85,rotation:2.2414,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.2,y:383.15,rotation:0.6959,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.0176,x:554.35,y:353.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:547.15,y:375.35,rotation:2.3341,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.4,y:383.05,rotation:0.7248,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.059,x:554.6,y:353.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:547.5,y:374.8,rotation:2.4277,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.55,y:382.95,rotation:0.7536,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.1021,x:554.85,y:353.2,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:547.8,y:374.3,rotation:2.5214,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.7,y:382.8,rotation:0.7825,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.1451,x:555.1,y:352.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:548.2,y:373.8,rotation:2.615,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.9,y:382.7,rotation:0.8113,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.1881,x:555.4,y:352.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:548.55,y:373.35,rotation:2.7078,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.05,y:382.6,rotation:0.8402,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.2295,x:555.65,y:352.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:548.95,y:372.85,rotation:2.8015,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.2,y:382.5,rotation:0.8699,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.2727,x:555.9,y:352.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:549.3,y:372.35,rotation:2.8951,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.4,y:382.35,rotation:0.8988,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.3159,x:556.15,y:352.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:549.65,y:371.85,rotation:2.9888,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.55,y:382.2,rotation:0.9276,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.3572,x:556.45,y:351.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:550,y:371.35,rotation:3.0816,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.7,y:382.1,rotation:0.9565,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.3994,x:556.7,y:351.6,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:550.35,y:370.85,rotation:3.1753,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:538.9,y:382,rotation:0.9853,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.4433,x:556.95,y:351.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:550.7,y:370.3,rotation:3.269,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.05,y:381.85,rotation:1.0142,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.4857,x:557.2,y:351.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:551.05,y:369.8,rotation:3.3618,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.2,y:381.8,rotation:1.0439,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.527,x:557.5,y:350.95,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:551.4,y:369.3,rotation:3.4555,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.4,y:381.65,rotation:1.0728,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.5701,x:557.75,y:350.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:551.8,y:368.8,rotation:3.5492,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.55,y:381.5,rotation:1.1016,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.6132,x:557.95,y:350.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:552.1,y:368.25,rotation:3.6422,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.7,y:381.4,rotation:1.1305,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.6546,x:558.25,y:350.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:552.5,y:367.8,rotation:3.7359,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.9,y:381.3,rotation:1.1593,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.6978,x:558.55,y:350.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:552.85,y:367.3,rotation:3.8297,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.05,y:381.15,rotation:1.1891,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.741,x:558.8,y:349.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:553.2,y:366.75,rotation:3.9225,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.2,y:381.1,rotation:1.2179,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.7831,x:559.05,y:349.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:553.55,y:366.3,rotation:4.0163,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.4,y:380.95,rotation:1.2468,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.8255,x:559.25,y:349.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:553.85,y:365.8,rotation:4.1092,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.55,y:380.8,rotation:1.2756,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.8686,x:559.6,y:349.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:554.2,y:365.25,rotation:4.203,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.7,y:380.7,rotation:1.3045,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.9102,x:559.8,y:348.9,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:554.6,y:364.75,rotation:4.2968,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:540.9,y:380.55,rotation:1.3334,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.9533,x:560.05,y:348.7,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:555,y:364.2,rotation:4.3898,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:541.05,y:380.45,rotation:1.3622,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.9954,x:560.35,y:348.45,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:555.35,y:363.75,rotation:4.4836,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:541.2,y:380.35,rotation:1.392,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:7.0377,x:560.6,y:348.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:555.7,y:363.2,rotation:4.5766,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:541.4,y:380.25,rotation:1.4208,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:7.0807,x:560.8,y:347.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:556,y:362.7,rotation:4.6712,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:541.5,y:380.05,rotation:1.4497,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.9805,x:560.15,y:348.45,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:555.45,y:363.3,rotation:4.5583,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:541.2,y:380.25,rotation:1.4156,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.88,x:559.45,y:349,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:554.75,y:363.9,rotation:4.4442,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:540.85,y:380.25,rotation:1.3789,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.7789,x:558.75,y:349.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:554,y:364.45,rotation:4.3303,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:540.45,y:380.4,rotation:1.3448,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.6785,x:558.1,y:349.95,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:553.4,y:365.05,rotation:4.2163,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:540.05,y:380.5,rotation:1.308,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.5773,x:557.4,y:350.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:552.7,y:365.65,rotation:4.1022,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:539.65,y:380.6,rotation:1.273,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.4768,x:556.75,y:351,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:551.95,y:366.15,rotation:3.9884,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:539.3,y:380.6,rotation:1.2372,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.3765,x:556.05,y:351.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:551.4,y:366.75,rotation:3.8744,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:538.9,y:380.75,rotation:1.2022,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.2754,x:555.5,y:351.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:550.6,y:367.35,rotation:3.7606,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:538.5,y:380.85,rotation:1.1664,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.1752,x:554.7,y:352.4,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:550.05,y:367.85,rotation:3.6458,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:538.15,y:380.9,rotation:1.1314,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:6.074,x:554.05,y:352.9,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:549.4,y:368.5,rotation:3.5327,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.75,y:381,rotation:1.0964,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.9737,x:553.35,y:353.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:548.7,y:369.05,rotation:3.4188,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:537.35,y:381.1,rotation:1.0605,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.8726,x:552.8,y:353.95,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:548.05,y:369.55,rotation:3.305,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.95,y:381.15,rotation:1.0256,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.7717,x:552.1,y:354.4,regX:0.2,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:547.3,y:370.2,rotation:3.1911,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.6,y:381.25,rotation:0.9897,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.6714,x:551.4,y:354.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:546.75,y:370.7,rotation:3.0773,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:536.2,y:381.35,rotation:0.9548,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.5704,x:550.65,y:355.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:545.95,y:371.3,rotation:2.9626,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.8,y:381.45,rotation:0.9189,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.471,x:549.95,y:355.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:545.3,y:371.85,rotation:2.8488,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.45,y:381.5,rotation:0.8839,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.3691,x:549.4,y:356.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:544.7,y:372.45,rotation:2.735,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:535.05,y:381.55,rotation:0.8481,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.2682,x:548.7,y:356.8,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:543.95,y:373.05,rotation:2.6212,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.65,y:381.7,rotation:0.8131,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.169,x:548.05,y:357.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:543.35,y:373.6,rotation:2.5074,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:534.2,y:381.7,rotation:0.7773,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:5.0671,x:547.25,y:357.85,regX:0.1,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:542.6,y:374.15,rotation:2.3928,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.8,y:381.75,rotation:0.7423,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.9671,x:546.7,y:358.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:542,y:374.75,rotation:2.279,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533.4,y:381.85,rotation:0.7073,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.8654,x:546,y:358.75,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:541.25,y:375.25,rotation:2.1653,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:533,y:381.95,rotation:0.6715,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.7653,x:545.35,y:359.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:540.65,y:375.85,rotation:2.0515,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.75,y:382.15,rotation:0.6365,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.6653,x:544.55,y:359.75,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:539.9,y:376.45,rotation:1.937,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:532.35,y:382.2,rotation:0.6006,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.5644,x:543.9,y:360.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:539.25,y:377,rotation:1.8233,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_8,p:{x:531.9,y:382.25,rotation:0.5657,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.4625,x:543.3,y:360.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:538.65,y:377.55,rotation:1.7095,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.6,y:382.4,rotation:0.5298,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.3626,x:542.65,y:361.2,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.95,y:378.15,rotation:1.5967,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:531.2,y:382.5,rotation:0.4948,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.2618,x:541.95,y:361.7,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:537.25,y:378.7,rotation:1.4829,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.8,y:382.6,rotation:0.459,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.1609,x:541.2,y:362.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:536.65,y:379.3,rotation:1.3675,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.4,y:382.6,rotation:0.424,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:4.061,x:540.65,y:362.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:535.9,y:379.85,rotation:1.2539,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:530.05,y:382.75,rotation:0.3891,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.9603,x:539.9,y:363.2,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_9,p:{x:535.25,y:380.35,rotation:1.1393,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.55,y:382.75,rotation:0.3532,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.8586,x:539.25,y:363.75,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:534.6,y:380.95,rotation:1.0256,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:529.25,y:382.9,rotation:0.3182,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.7578,x:538.55,y:364.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.95,y:381.5,rotation:0.9111,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.9,y:382.95,rotation:0.2824,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.657,x:537.8,y:364.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:533.25,y:382.05,rotation:0.7974,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528.45,y:383.1,rotation:0.2474,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.5563,x:537.2,y:365.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:532.6,y:382.65,rotation:0.6828,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:528,y:383.1,rotation:0.2116,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.4547,x:536.5,y:365.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.9,y:383.2,rotation:0.57,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.65,y:383.15,rotation:0.1766,regX:0,regY:0}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.3539,x:535.8,y:366.15,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:531.15,y:383.8,rotation:0.4555,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:527.35,y:383.35,rotation:0.1408,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.2541,x:535.15,y:366.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:530.5,y:384.3,rotation:0.341,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.95,y:383.4,rotation:0.1058,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.1534,x:534.4,y:367.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.9,y:384.85,rotation:0.2282,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.55,y:383.5,rotation:0.0691,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:3.0528,x:533.85,y:367.55,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:529.1,y:385.45,rotation:0.1137,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_8,p:{x:526.2,y:383.6,rotation:0.035,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.9519,x:533.1,y:368,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.75}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.8986,x:532.85,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.6}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.8443,x:532.65,y:368.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.5}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.791,x:532.3,y:368.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:528,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.35}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.7375,x:532,y:369.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.2}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.6841,x:531.75,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:525.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.63,x:531.5,y:369.85,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.95}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.5765,x:531.3,y:370.15,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.8}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.5231,x:530.95,y:370.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.65}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.4697,x:530.7,y:370.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:527.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.55}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.4155,x:530.5,y:371.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.4}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.3621,x:530.15,y:371.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.25}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.3087,x:529.95,y:371.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524.15}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.2554,x:529.6,y:371.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:524}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.2011,x:529.35,y:372.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.85}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.1478,x:529.05,y:372.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:526.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.75}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.0944,x:528.85,y:372.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.6}}]},1).to({state:[{t:this.instance_10,p:{rotation:2.0401,x:528.5,y:373,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.45}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.9876,x:528.35,y:373.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.3}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.9334,x:528.05,y:373.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.2}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.8801,x:527.8,y:374.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:523.05}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.8267,x:527.55,y:374.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.9}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.7724,x:527.3,y:374.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:525,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.8}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.7191,x:527,y:374.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.65}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.6649,x:526.65,y:375.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.5}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.6115,x:526.35,y:375.45,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.4}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.5582,x:526.2,y:375.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.25}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.5039,x:525.95,y:376.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:522.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.4506,x:525.55,y:376.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:524.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.95}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.3972,x:525.3,y:376.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.85}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.343,x:525.1,y:376.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.7}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.2897,x:524.8,y:377.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.55}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.2363,x:524.5,y:377.5,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.45}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.1821,x:524.2,y:377.8,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.3}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.1288,x:523.95,y:378.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:523.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.15}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.0763,x:523.7,y:378.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:521.05}}]},1).to({state:[{t:this.instance_10,p:{rotation:1.0221,x:523.5,y:378.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.9}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.9688,x:523.25,y:379,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.75}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.9146,x:522.85,y:379.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.6}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.8603,x:522.6,y:379.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.5}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.807,x:522.4,y:379.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.35}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.7537,x:522.05,y:380.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:522,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.2}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.6994,x:521.8,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:520.1}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.6461,x:521.55,y:380.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.95}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.5928,x:521.35,y:381.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.8}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.5386,x:521,y:381.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.7}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.4852,x:520.7,y:381.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.55}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.4319,x:520.45,y:381.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:521.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.4}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.3777,x:520.3,y:382.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.25}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.3244,x:519.9,y:382.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519.15}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.271,x:519.65,y:382.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:519}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.2168,x:519.4,y:383.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.85}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.1635,x:519.1,y:383.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.75}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.1102,x:518.85,y:383.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:520.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.6}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.0568,x:518.55,y:383.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.45}}]},1).to({state:[{t:this.instance_10,p:{rotation:0.0035,x:518.4,y:384.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.35}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.049,x:518.05,y:384.55,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.2}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.1023,x:517.7,y:384.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:518.05}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.1565,x:517.5,y:385.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:517.9}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.2098,x:517.3,y:385.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:517.8}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.2098,x:517.3,y:385.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:517.8}}]},1).to({state:[{t:this.instance_10,p:{rotation:-0.2649,x:517,y:385.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_9,p:{x:519,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_11,p:{x:517.65}}]},149).wait(1));

	// livingroom_credits
	this.instance_12 = new lib.wood();
	this.instance_12.setTransform(15,10);

	this.instance_13 = new lib.table();

	this.instance_14 = new lib.cottagewall();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]},1620).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]},242).wait(148));

	// button_to_return
	this.restart = new lib._return();
	this.restart.name = "restart";
	this.restart.setTransform(422.75,647.35,1,1,0,0,0,32.5,33.9);
	this.restart._off = true;
	new cjs.ButtonHelper(this.restart, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.restart).wait(1510).to({_off:false},0).to({_off:true},110).wait(390));

	// button_hotpad
	this.hotpad = new lib.hotPad();
	this.hotpad.name = "hotpad";
	this.hotpad.setTransform(988.35,579.7,1,1,0,0,0,25.4,26.6);
	this.hotpad._off = true;
	new cjs.ButtonHelper(this.hotpad, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.hotpad).wait(1349).to({_off:false},0).to({_off:true},101).wait(560));

	// pouring_tea
	this.instance_15 = new lib.pouringtea();
	this.instance_15.setTransform(1,14);
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1450).to({_off:false},0).to({_off:true},170).wait(390));

	// hide_hotpad
	this.instance_16 = new lib.potholdercover();
	this.instance_16.setTransform(1,14);
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(1450).to({_off:false},0).to({_off:true},170).wait(390));

	// cup_and_tea
	this.instance_17 = new lib.cupandtea();
	this.instance_17.setTransform(1,14);
	this.instance_17._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(1313).to({_off:false},0).to({_off:true},307).wait(390));

	// teapotoncounter
	this.instance_18 = new lib.teapotoncounter();
	this.instance_18.setTransform(-31,-18);
	this.instance_18._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(1313).to({_off:false},0).to({_off:true},137).wait(560));

	// plant_shelf
	this.instance_19 = new lib.plantshelf();
	this.instance_19.setTransform(1,14);
	this.instance_19._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(1313).to({_off:false},0).to({_off:true},307).wait(390));

	// hotpad
	this.instance_20 = new lib.hotpad();
	this.instance_20.setTransform(-31,-30);
	this.instance_20._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_20).wait(1313).to({_off:false},0).to({_off:true},307).wait(390));

	// counter
	this.instance_21 = new lib.counter();
	this.instance_21.setTransform(1,14);
	this.instance_21._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_21).wait(1313).to({_off:false},0).to({_off:true},307).wait(390));

	// steam
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#6DB688").s().p("AgIBPIgIgBIgIgCIgHgEIgIgEIgHgEIgGgFIgGgGIgFgGIgEgHIgFgHIgDgIIgCgIIgCgJIAAgIIAAgIIACgIIACgIIADgHIAFgIIAEgHIAFgGIAGgGIAGgFIAHgEIAIgFIAHgDIAIgCIAIgBIAIgBIAIABIAJABIAIACIAIADIAHAFIAHAEIAGAFIAGAGIAFAGIAFAHIADAIIAEAHIACAIIABAIIABAIIgBAIIgBAJIgCAIIgEAIIgDAHIgFAHIgFAGIgGAGIgGAFIgHAEIgHAEIgIAEIgIACIgJABIgIABIgIgBg");
	this.shape_3.setTransform(1433.5,617.75);
	this.shape_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1134).to({_off:false},0).to({_off:true},179).wait(697));

	// button_stove
	this.Nob = new lib.stovenob();
	this.Nob.name = "Nob";
	this.Nob.setTransform(780.25,736.45,1,1,0,0,0,21.4,21.1);
	new cjs.ButtonHelper(this.Nob, 0, 1, 1);

	this.Off = new lib.turnOff();
	this.Off.name = "Off";
	this.Off.setTransform(781.7,740.4,1,1,0,0,0,26.6,25.4);
	new cjs.ButtonHelper(this.Off, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.Nob}]},989).to({state:[]},97).to({state:[{t:this.Off}]},79).to({state:[]},148).to({state:[]},309).wait(388));

	// potholder_by_stove
	this.instance_22 = new lib.potholder();
	this.instance_22.setTransform(1,14);
	this.instance_22._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(965).to({_off:false},0).to({_off:true},348).wait(697));

	// picture2
	this.instance_23 = new lib.picturepngcopy();
	this.instance_23.setTransform(1,14);
	this.instance_23._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_23).wait(965).to({_off:false},0).to({_off:true},348).wait(697));

	// herbs
	this.instance_24 = new lib.herbs();
	this.instance_24.setTransform(1,14);
	this.instance_24._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_24).wait(965).to({_off:false},0).to({_off:true},348).wait(697));

	// burner_on
	this.instance_25 = new lib.teapotoncounter();
	this.instance_25.setTransform(77,68,0.875,0.9032);

	this.instance_26 = new lib.stoveon();
	this.instance_26.setTransform(20,7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_26},{t:this.instance_25}]},1090).to({state:[]},223).to({state:[]},255).wait(442));

	// stove
	this.instance_27 = new lib.stove();
	this.instance_27.setTransform(7,0);
	this.instance_27._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_27).wait(965).to({_off:false},0).to({_off:true},348).wait(697));

	// thought3
	this.text_1 = new cjs.Text("Sipping on some warm tea", "35px 'Times New Roman'", "#006633");
	this.text_1.lineHeight = 41;
	this.text_1.lineWidth = 215;
	this.text_1.alpha = 0.71372549;
	this.text_1.parent = this;
	this.text_1.setTransform(528.1,180);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f().s("rgba(51,51,51,0)").ss(6,1,1).p("AQiqQQF4DeAAEyQAAFFmoDmQmnDmpWAAQpXAAmnjmQlDiwhNjn");
	this.shape_4.setTransform(674.8375,274.35);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("rgba(255,153,255,0.498)").s().p("Av9IsIgwgbQl4jeABkzQgBlFGojmQGnjlJWAAQJXAAGnDlQFECwBMDnQAYBIgBBMQABFGmoDmQmnDmpXgBQpWABmnjmg");
	this.shape_5.setTransform(638.45,223.5);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#B08DAC").s().p("Av9IsIgwgbQl4jeABkzQgBlFGojmQGnjlJWAAQJXAAGnDlQFECwBMDnQAYBIgBBMQABFGmoDmQmnDmpXgBQpWABmnjmg");
	this.shape_6.setTransform(638.45,223.5);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f().s("rgba(51,51,51,0)").ss(6,1,1).p("ASWpfQDnC9AADxQAAFFmnDmQmnDmpWAAQpXAAmojmQjuiChoig");
	this.shape_7.setTransform(677.675,279.3);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#B08DAC").s().p("Av1KGQgwgXgvgZIgzgdQmYjvABlKQgBldHLj4QHLj3KJAAQKKAAHKD3QFfC9BTD5QASA2AFA4QADAZgBAYQABFenMD4QnKD3qKABQpGAAmvjIg");
	this.shape_8.setTransform(638.5,223.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_5},{t:this.shape_4},{t:this.text_1,p:{y:180,text:"Sipping on some warm tea",font:"35px 'Times New Roman'",lineHeight:40.75,x:528.1,lineWidth:215}}]},378).to({state:[{t:this.shape_6},{t:this.shape_4},{t:this.text_1,p:{y:172,text:"I did just drink the last of my tea, though...",font:"29px 'Times New Roman'",lineHeight:34.1,x:528.1,lineWidth:215}}]},114).to({state:[{t:this.shape_8},{t:this.shape_7},{t:this.text_1,p:{y:155,text:"Shall I go make another pot before the day gets on too long?",font:"29px 'Times New Roman'",lineHeight:34.1,x:545.1,lineWidth:248}}]},106).to({state:[]},135).wait(1277));

	// button4
	this.lidtop = new lib.lid();
	this.lidtop.name = "lidtop";
	this.lidtop.setTransform(46.4,608.45,1,1,0,0,0,31.9,31.9);
	new cjs.ButtonHelper(this.lidtop, 0, 1, 1);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f().s("rgba(255,153,204,0.639)").ss(6,1,1).p("AEBEBImKA+Ii1liIEZkbIFkC1g");
	this.shape_9.setTransform(46.4,608.475);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_9},{t:this.lidtop}]},962).to({state:[]},3).wait(1045));

	// button3
	this.playme = new lib.play();
	this.playme.name = "playme";
	this.playme.setTransform(482,357.95,1,1,0,0,0,197,76);
	this.playme._off = true;
	new cjs.ButtonHelper(this.playme, 0, 1, 2, false, new lib.play(), 3);

	this.timeline.addTween(cjs.Tween.get(this.playme).wait(1).to({_off:false},0).to({_off:true},1).wait(2008));

	// faucet
	this.water = new lib.faucet();
	this.water.name = "water";
	this.water.setTransform(596.4,371.5,1,1,0,0,0,31.6,31.1);
	this.water._off = true;
	new cjs.ButtonHelper(this.water, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.water).wait(744).to({_off:false},0).to({_off:true},2).wait(1264));

	// emptymug_
	this.empty = new lib.emptymug();
	this.empty.name = "empty";
	this.empty.setTransform(742,546.2,1,1,0,0,0,18.9,19.1);
	this.empty._off = true;
	new cjs.ButtonHelper(this.empty, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.empty).wait(731).to({_off:false},0).to({_off:true},2).wait(1277));

	// button2_hint
	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f().s("#FFCCCC").ss(6,1,1).p("AAOB5IiFhGIAAgEIAYiQIBKgLIBKgMIBECGg");
	this.shape_10.setTransform(861.05,442.55);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("rgba(51,51,51,0.008)").s().p("Ah5gWIB2hfIByBMIhLALIgXCQIAXiQIBLgLIALAHIgnCRIhGADIhQAEgABvgpg");
	this.shape_11.setTransform(847.775,435.875);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_11},{t:this.shape_10}]},453).to({state:[]},39).wait(1518));

	// button2
	this.putmugdown = new lib.button2();
	this.putmugdown.name = "putmugdown";
	this.putmugdown.setTransform(856.1,446.95,1,1,0,0,0,20.9,16);
	this.putmugdown._off = true;
	new cjs.ButtonHelper(this.putmugdown, 0, 1, 2, false, new lib.button2(), 3);

	this.timeline.addTween(cjs.Tween.get(this.putmugdown).wait(266).to({_off:false},0).to({_off:true},226).wait(1518));

	// buttons
	this.DrinkTea = new lib.button1();
	this.DrinkTea.name = "DrinkTea";
	this.DrinkTea.setTransform(723,525.85);
	new cjs.ButtonHelper(this.DrinkTea, 0, 1, 2, false, new lib.button1(), 3);

	this.DrinkTea_1 = new lib.button1();
	this.DrinkTea_1.name = "DrinkTea_1";
	this.DrinkTea_1.setTransform(723,525.85);
	new cjs.ButtonHelper(this.DrinkTea_1, 0, 1, 2, false, new lib.button1(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.DrinkTea_1},{t:this.DrinkTea}]},239).to({state:[]},253).wait(1518));

	// helper_for_btn1
	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f().s("#FFCCCC").ss(4,1,1).p("ADaC8Ik0BCIifkQIDTjrIEgCAg");
	this.shape_12.setTransform(741.25,543.025);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("rgba(51,51,51,0)").s().p("Aj5gSIDTjrIEgCAIggE5Ik1BCg");
	this.shape_13.setTransform(741.25,543.025);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_13},{t:this.shape_12}]},238).to({state:[]},3).to({state:[]},251).wait(1518));

	// thought2_b2
	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("AF4AAQAABVhuA8QhuA9icAAQibAAhug9Qhug8AAhVQAAhUBug9QBug8CbAAQCcAABuA8QBuA9AABUg");
	this.shape_14.setTransform(787.65,308.5);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("rgba(255,153,255,0.51)").s().p("AkJCRQhvg8AAhVQAAhUBvg9QBug7CbgBQCcABBuA7QBuA9AABUQAABVhuA8QhuA8icAAQibAAhug8g");
	this.shape_15.setTransform(787.65,308.5);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#B08DAC").s().p("AkJCRQhvg8AAhVQAAhUBvg9QBug7CbgBQCcABBuA7QBuA9AABUQAABVhuA8QhuA8icAAQibAAhug8g");
	this.shape_16.setTransform(787.65,308.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_15},{t:this.shape_14}]},244).to({state:[{t:this.shape_16},{t:this.shape_14}]},184).to({state:[]},305).to({state:[]},40).wait(1237));

	// thought2_b1
	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("AEJAAQAAA6hNApQhOAphuAAQhtAAhOgpQhNgpAAg6QAAg5BNgpQBOgpBtAAQBuAABOApQBNApAAA5g");
	this.shape_17.setTransform(837.5,338.95);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("rgba(255,153,255,0.51)").s().p("Ai7BjQhNgpAAg6QAAg5BNgpQBOgpBtAAQBuAABOApQBNApAAA5QAAA6hNApQhOAphuAAQhtAAhOgpg");
	this.shape_18.setTransform(837.5,338.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_18},{t:this.shape_17}]},242).to({state:[]},491).to({state:[]},40).wait(1237));

	// narrative_3
	this.text_2 = new cjs.Text("Such a peaceful day to be indoors...", "35px 'Times New Roman'", "#006633");
	this.text_2.lineHeight = 41;
	this.text_2.lineWidth = 211;
	this.text_2.alpha = 0.71764706;
	this.text_2.parent = this;
	this.text_2.setTransform(540,167.4);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("AM+rKQAuAWAsAZQGiDuAAFPQAAFPmiDtQmhDtpOAAQpOAAmhjtQiThUhghf");
	this.shape_19.setTransform(703.25,267.425);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("rgba(255,153,255,0.498)").s().p("ArFLTQgwgMgugPQidgziLhIQnHjuAAlPQAAlOHHjuQHHjtKEAAQKEAAHIDtQC2BgBuBvQAlAlAcAnQBiCGAACbQAAFPnHDuQnIDtqEAAQmFAAlAhXg");
	this.shape_20.setTransform(640.55,224.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_20},{t:this.shape_19},{t:this.text_2}]},244).to({state:[]},134).to({state:[]},40).wait(1592));

	// narrative2
	this.text_3 = new cjs.Text("enjoying her Saturday hobbie time.", "42px 'Times New Roman'", "#006633");
	this.text_3.lineHeight = 49;
	this.text_3.lineWidth = 602;
	this.text_3.alpha = 0.72549020;
	this.text_3.parent = this;
	this.text_3.setTransform(15.05,271.5);
	this.text_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.text_3).wait(94).to({_off:false},0).to({_off:true},98).wait(1818));

	// narrative1
	this.text_4 = new cjs.Text("Jolene Plantar lived a simple life,", "42px 'Times New Roman'", "#006633");
	this.text_4.lineHeight = 49;
	this.text_4.lineWidth = 636;
	this.text_4.alpha = 0.73725490;
	this.text_4.parent = this;
	this.text_4.setTransform(27.05,265.95);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("EgyOgJNMBkdAAAIAASbMhkdAAAg");
	this.shape_21.setTransform(357.525,84.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_21},{t:this.text_4}]},6).to({state:[]},88).wait(1916));

	// dialog_box
	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("Egx/gHoIAAgfMBj/AAAIAAQPMhj/AAAIAAlx");
	this.shape_22.setTransform(345.025,315.95);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("rgba(255,153,153,0.71)").s().p("Egs/AFAIh4AAIAAp/IB4AAMBb3AAAIAAJ/g");
	this.shape_23.setTransform(313.075,299);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_23},{t:this.shape_22}]},6).to({state:[{t:this.shape_23},{t:this.shape_22}]},108).to({state:[]},78).to({state:[]},294).wait(1524));

	// bubble1
	this.shape_24 = new cjs.Shape();
	this.shape_24.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("ADIAAQAAApg7AeQg6AdhTAAQhSAAg6gdQg7geAAgpQAAgpA7gdQA6gdBSAAQBTAAA6AdQA7AdAAApg");
	this.shape_24.setTransform(864,329.05);

	this.shape_25 = new cjs.Shape();
	this.shape_25.graphics.f("rgba(255,153,255,0.518)").s().p("AiMBGQg7gdAAgpQAAgpA7gdQA6gdBSAAQBTAAA6AdQA7AdAAApQAAApg7AdQg6AehTAAQhSAAg6geg");
	this.shape_25.setTransform(864,329.05);

	this.shape_26 = new cjs.Shape();
	this.shape_26.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("AEHjaQAZAhAAAnQAABNhhA2QhgA1iHAAQiJAAhgg1Qhgg2AAhNQAAgnAZghAFyB3QAAApg7AdQg6AehTAAQhTAAg6geQg6gdAAgpQAAgqA6gdQA6gdBTAAQBTAAA6AdQA7AdAAAqg");
	this.shape_26.setTransform(847,317.175);

	this.shape_27 = new cjs.Shape();
	this.shape_27.graphics.f("rgba(255,153,255,0.518)").s().p("AAdE9Qg6gdAAgpQAAgqA6gdQA6gdBTAAQBTAAA6AdQA7AdAAAqQAAApg7AdQg6AehTAAQhTAAg6gegAkRgfQgvgbgYggQgZghAAgnQAAhMBgg2QBgg2CJAAQCIAABgA2QBgA2AABMQAAAngZAhQgYAggvAbQhgA1iIAAQiJAAhgg1g");
	this.shape_27.setTransform(847,304.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_25},{t:this.shape_24}]},192).to({state:[{t:this.shape_27},{t:this.shape_26}]},11).to({state:[]},39).to({state:[]},250).wait(1518));

	// thought
	this.text_5 = new cjs.Text("", "30px 'TimesNewRomanPSMT'", "#FF99FF");
	this.text_5.lineHeight = 35;
	this.text_5.lineWidth = 100;
	this.text_5.alpha = 0.49803922;
	this.text_5.parent = this;
	this.text_5.setTransform(1088.25,265.3);

	this.text_6 = new cjs.Text("I could go for a sip of tea right now...", "30px 'Times New Roman'", "#006633");
	this.text_6.lineHeight = 35;
	this.text_6.lineWidth = 274;
	this.text_6.alpha = 0.72941176;
	this.text_6.parent = this;
	this.text_6.setTransform(574,166.05);

	this.shape_28 = new cjs.Shape();
	this.shape_28.graphics.f().s("rgba(9,8,4,0)").ss(1,1,1).p("AZyAAQAAFPnkDuQniDtqsAAQqrAAnjjtQnjjuAAlPQAAlPHjjtQHjjtKrAAQKsAAHiDtQHkDtAAFPg");
	this.shape_28.setTransform(710,210.05);

	this.shape_29 = new cjs.Shape();
	this.shape_29.graphics.f("rgba(255,153,255,0.518)").s().p("AyOI8QnjjtAAlPQAAlOHjjuQHjjtKrAAQKrAAHjDtQHkDuAAFOQAAFPnkDtQnjDuqrAAQqrAAnjjug");
	this.shape_29.setTransform(710,210.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_29},{t:this.shape_28},{t:this.text_6},{t:this.text_5}]},213).to({state:[]},29).to({state:[]},250).wait(1518));

	// curtains
	this.instance_28 = new lib.curtains();
	this.instance_28.setTransform(-18,0);
	this.instance_28._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_28).wait(733).to({_off:false},0).to({_off:true},232).wait(1045));

	// teapot
	this.instance_29 = new lib.teapotinsink();
	this.instance_29.setTransform(1,0);

	this.shape_30 = new cjs.Shape();
	this.shape_30.graphics.f("rgba(1,1,1,0)").s().p("ABwD8QhzgHhsABQg+ABgagBQgwgDglgLQhMgZgxhFQgxhFAChPQADhPA0hDQA1hDBNgUQAcgIAmgDIBCgBIDVABQBbABAwAHQBNALA0AhQA+AnAfBHQAfBGgNBIQgNBIg2A3Qg1A4hIAPQggAIgqgBQgTAAg4gDg");
	this.shape_30.setTransform(375.6631,522.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_30},{t:this.instance_29}]},733).to({state:[]},232).wait(1045));

	// water
	this.instance_30 = new lib.water();
	this.instance_30.setTransform(1,0);
	this.instance_30._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_30).wait(749).to({_off:false},0).to({_off:true},213).wait(1048));

	// back_of_pot_b4_water
	this.shape_31 = new cjs.Shape();
	this.shape_31.graphics.f("#3B4349").s().p("AgoCGQgqgCgrAAIhcAAIhKAAIgcAAIgFAAIgEgBIgEAAIgFgBIgEgBQgRgFgLgOQgNgRgBgVQAAgKAEgJQgOgJgFgTQgJgeAagUQASgNAWAAIgGgFQgggdAWglQAKgQARgEIACAAIAFgBQAZgCAaAAICCAAIB3AAIB1gBQAngBAlAFIAFACIACAAIADAAIADABIAEAAIAEABIAEAAIAEABIADABIADABQAPgBAPAFQANADAIAKIADADQAFAIADAJQADAMgCALQgCALgIAKQgFAGgGAFIAcADQAIABAGAFQAiAegaAmQgLAQgTADQAAASgOANQgWAUgggDQgLgCgNAAIhMAAIgEACIgDABIgEAAIgEABIgEABIgEABIgEACIgEAAIgFABIgEABIgFAAIgEAAIgDABIgDABIgEABIgEABIgFABIgEAAQgcAHgfAAIgIAAgAFUgZQghgKgEghIgBgEQABgSAKgMQAJgKAPgFQAggMAVAcQAJALACALQADARgMARQgPAWgWAAQgHAAgIgCg");
	this.shape_31.setTransform(382.8216,539.3725);

	this.shape_32 = new cjs.Shape();
	this.shape_32.graphics.f("#B19B78").s().p("AFRAyQgVgcghAMQgPAFgIAKIgYABIgfAAIgCgDQgJgKgMgEQgPgFgQACIgDgBIgDgCIgDgBIgEAAIgEgBIgEAAIgEgBIgCAAIgDAAIgEgBQgmgGgmABIh1ACIh4AAIiBgBQgaAAgaADIgFAAIgCgDQgEgIgCgJIAAgFQAAgLAFgMQAFgMALgIIALgHIAEgCIAEgBIAEgBIAEAAIAEgBIARgFIAOgCIARAAIAMAAIAOAAIAEAAQAjgHAkABIBBACIBOAAIBKgCQAdAAAdAFIADAAIAEACIAEAAIADABIAEABIAEACIADABIAIABIAEAAIAEABIAEABIADABIAEACIADAAIADABIAEABIADACIAmAAIAgAAIAbAAIAbAAQALgBALACIAJADQAXAAAVAMQAPAIAMANQANAMABARQACASgKAPQgMASgWADIgCABQgCgLgIgLg");
	this.shape_32.setTransform(388.1852,524.15);

	this.shape_33 = new cjs.Shape();
	this.shape_33.graphics.f("#918C82").s().p("AgDgJQACAJADAHIACADIgCAAQgFgKAAgJg");
	this.shape_33.setTransform(349.5,525.375);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_33},{t:this.shape_32},{t:this.shape_31}]},733).to({state:[]},232).wait(1045));

	// kitchen_sink
	this.instance_31 = new lib.kitchensink();
	this.instance_31.setTransform(1,0);

	this.shape_34 = new cjs.Shape();
	this.shape_34.graphics.f().s("#FFCCCC").ss(6,1,1).p("AjlAAIHLAA");
	this.shape_34.setTransform(375.45,523.45);

	this.shape_35 = new cjs.Shape();
	this.shape_35.graphics.f("#B19B78").s().p("AhlD8Qg/AAgigDQg1gFgogRQhCgbgqg+Qgrg/gBhHQgBhHApg/QAohABBgdQA7gbBagBQA0AABnAEQAyAABlgFQBYABA5AZQAvAWAjAoQAjApAPAyQANArgEAuQgDAugUApQgTAqgiAgQgiAggqASQgoARg4AFQgiAEhBAAgAEKgJInLAAg");
	this.shape_35.setTransform(371.8859,524.425);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_35},{t:this.shape_34},{t:this.instance_31}]},733).to({state:[]},232).wait(1045));

	// basket
	this.instance_32 = new lib.basket();
	this.instance_32.setTransform(783,508,0.4743,0.4743);

	this.timeline.addTween(cjs.Tween.get(this.instance_32).to({_off:true},733).wait(1277));

	// drinking_tea
	this.instance_33 = new lib.yarninonehand();
	this.instance_33.setTransform(-11,0);

	this.instance_34 = new lib.frogdrinking();
	this.instance_34.setTransform(-13,2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_34},{t:this.instance_33}]},241).to({state:[]},251).wait(1518));

	// RC2
	this.instance_35 = new lib.Tween3("synched",0);
	this.instance_35.setTransform(520,384);

	this.instance_36 = new lib.Tween2("synched",0);
	this.instance_36.setTransform(523,384);

	this.instance_37 = new lib.Tween1("synched",0);
	this.instance_37.setTransform(518,384);

	this.instance_38 = new lib.Tween4("synched",0);
	this.instance_38.setTransform(525.75,383.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_37,p:{rotation:0,x:518,y:384,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523,y:384,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520,y:384,rotation:0,regX:0,regY:0}}]},492).to({state:[{t:this.instance_37,p:{rotation:0.0551,x:518.35,y:383.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.15,y:384.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.15,y:384,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.111,x:518.65,y:383.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.35,y:384.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.3,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.167,x:519,y:383.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.5,y:384.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.45,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.2221,x:519.35,y:382.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.7,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.6,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.278,x:519.65,y:382.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.85,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.75,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.334,x:520,y:382.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524,y:384.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:520.9,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.3891,x:520.35,y:382.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.2,y:384.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.05,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.445,x:520.65,y:381.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.35,y:384.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.2,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.501,x:521,y:381.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.55,y:384.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.35,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.556,x:521.35,y:381.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.7,y:384.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.5,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.612,x:521.65,y:380.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.9,y:384.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.65,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.668,x:522,y:380.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.05,y:384.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.8,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.723,x:522.35,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.2,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:521.95,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.779,x:522.65,y:380.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.4,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.1,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.835,x:523,y:379.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.55,y:384.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.2,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.89,x:523.35,y:379.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.75,y:384.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.35,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.946,x:523.65,y:379.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.9,y:384.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.5,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.0011,x:524,y:378.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.05,y:384.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.65,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.057,x:524.35,y:378.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.25,y:384.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.8,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.113,x:524.65,y:378.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.4,y:384.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:522.95,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.169,x:525,y:378.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.6,y:384.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.1,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.2241,x:525.35,y:377.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.75,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.25,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.28,x:525.65,y:377.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.95,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.4,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.336,x:526,y:377.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.1,y:385.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.55,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.3911,x:526.35,y:377,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.25,y:385.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.7,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.4471,x:526.7,y:376.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.45,y:385.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:523.85,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.5022,x:527,y:376.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.6,y:385.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.5581,x:527.35,y:376.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.8,y:385.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.15,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.6141,x:527.7,y:375.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.95,y:385.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.3,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.6692,x:528,y:375.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.1,y:385.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.45,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.7252,x:528.35,y:375.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.3,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.6,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.7812,x:528.7,y:375.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.45,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.75,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.8363,x:529,y:374.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.65,y:385.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:524.9,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.8923,x:529.35,y:374.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.8,y:385.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.05,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.9482,x:529.7,y:374.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529,y:385.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.2,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.0034,x:530,y:373.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.15,y:385.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.35,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.0594,x:530.35,y:373.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.3,y:385.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.5,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.1153,x:530.7,y:373.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.5,y:385.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.65,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.1705,x:531,y:373.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.65,y:385.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.8,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.2265,x:531.35,y:372.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.85,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:525.95,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.2816,x:531.7,y:372.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.1,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.3376,x:532,y:372.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.15,y:385.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.25,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.3936,x:532.35,y:372,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.35,y:385.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.4,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.4487,x:532.7,y:371.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.5,y:385.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.55,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.5047,x:533,y:371.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.65,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.5607,x:533.35,y:371.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.85,y:386.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.8,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.6159,x:533.7,y:370.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.05,y:386.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.95,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.6719,x:534,y:370.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.2,y:386.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.1,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.727,x:534.35,y:370.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.35,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.25,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.783,x:534.7,y:370.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.55,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.4,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.8382,x:535,y:369.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.7,y:386.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.55,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.8942,x:535.35,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.9,y:386.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.7,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.9502,x:535.7,y:369.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.05,y:386.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.85,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.0054,x:536,y:368.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.2,y:386.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.0614,x:536.35,y:368.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.4,y:386.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.15,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.1165,x:536.7,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.55,y:386.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.3,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.1726,x:537,y:368.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.75,y:386.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.45,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.2287,x:537.35,y:367.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.9,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.6,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.2838,x:537.7,y:367.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.1,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.75,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.3399,x:538,y:367.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.25,y:386.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.9,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.3951,x:538.35,y:366.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.4,y:386.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.05,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.4511,x:538.7,y:366.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.6,y:386.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.2,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.5063,x:539,y:366.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.75,y:386.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.35,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.5623,x:539.35,y:366.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.95,y:386.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.5,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.6175,x:539.7,y:365.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.1,y:386.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.65,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.6736,x:540,y:365.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.25,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.8,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.7296,x:540.35,y:365.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.45,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.95,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.7848,x:540.7,y:365,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.6,y:387,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.1,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.8409,x:541.05,y:364.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.8,y:387.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.25,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.8961,x:541.35,y:364.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.95,y:387.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.4,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.9522,x:541.7,y:364.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.15,y:387.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.55,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.0074,x:542.05,y:363.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.3,y:387.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.7,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.0635,x:542.35,y:363.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.45,y:387.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.85,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.1188,x:542.7,y:363.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.65,y:387.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.1748,x:543.05,y:363.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.8,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.1,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.2301,x:543.35,y:362.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.25,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.2862,x:543.7,y:362.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.15,y:387.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.4,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.3414,x:544.05,y:362.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.3,y:387.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.55,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.3975,x:544.35,y:361.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.5,y:387.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.7,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.4528,x:544.7,y:361.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.65,y:387.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.85,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.5089,x:545.05,y:361.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.85,y:387.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.5641,x:545.35,y:361.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537,y:387.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.15,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.6202,x:545.7,y:360.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.2,y:387.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.3,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.6756,x:546.05,y:360.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.35,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.45,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.7317,x:546.35,y:360.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.5,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.6,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.7869,x:546.7,y:360,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.7,y:387.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.75,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.8422,x:547.05,y:359.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.85,y:387.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.9,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.8984,x:547.35,y:359.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:538.05,y:387.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.05,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.9546,x:547.7,y:359.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:538.2,y:387.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.2,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.996,x:547.95,y:359,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:538.55,y:387.45,rotation:0.0927,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.35,y:385.9,rotation:0.0289,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.038,x:548.3,y:358.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:538.9,y:386.95,rotation:0.1862,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.55,y:385.75,rotation:0.0577,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.081,x:548.55,y:358.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:539.25,y:386.45,rotation:0.2798,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.7,y:385.65,rotation:0.0866,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.1231,x:548.75,y:358.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:539.6,y:385.95,rotation:0.3733,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.85,y:385.55,rotation:0.1154,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.167,x:549.05,y:358.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:540,y:385.45,rotation:0.4669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.05,y:385.4,rotation:0.1443,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.2084,x:549.3,y:357.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:540.35,y:384.9,rotation:0.5604,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.2,y:385.3,rotation:0.174,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.2515,x:549.6,y:357.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:540.7,y:384.4,rotation:0.654,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.35,y:385.15,rotation:0.2028,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.2944,x:549.9,y:357.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:541.05,y:383.9,rotation:0.7466,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.55,y:385.05,rotation:0.2317,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.3366,x:550.1,y:357.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:541.4,y:383.4,rotation:0.8402,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.7,y:384.95,rotation:0.2605,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.3787,x:550.4,y:357,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:541.75,y:382.9,rotation:0.9338,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.85,y:384.8,rotation:0.2894,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.4218,x:550.65,y:356.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:542.1,y:382.4,rotation:1.0273,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.05,y:384.7,rotation:0.3182,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.4647,x:550.9,y:356.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:542.45,y:381.9,rotation:1.1209,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.2,y:384.6,rotation:0.348,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.5069,x:551.2,y:356.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:542.9,y:381.45,rotation:1.2136,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.35,y:384.45,rotation:0.3768,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.55,x:551.45,y:356.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:543.25,y:380.95,rotation:1.3063,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.55,y:384.35,rotation:0.4057,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.5922,x:551.7,y:355.9,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:543.6,y:380.45,rotation:1.3999,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.7,y:384.25,rotation:0.4345,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.6344,x:551.95,y:355.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:543.95,y:379.9,rotation:1.4934,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.85,y:384.1,rotation:0.4634,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.6774,x:552.2,y:355.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:544.3,y:379.35,rotation:1.587,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.05,y:384,rotation:0.4922,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.7196,x:552.5,y:355.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:544.65,y:378.9,rotation:1.6806,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.2,y:383.9,rotation:0.5219,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.7618,x:552.75,y:355,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:545,y:378.4,rotation:1.7742,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.35,y:383.75,rotation:0.5508,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.8049,x:553,y:354.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:545.35,y:377.9,rotation:1.8669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.55,y:383.65,rotation:0.5796,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.8472,x:553.25,y:354.55,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:545.7,y:377.4,rotation:1.9605,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.7,y:383.5,rotation:0.6085,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.8902,x:553.55,y:354.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:546.1,y:376.9,rotation:2.0541,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.85,y:383.4,rotation:0.6374,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.9315,x:553.8,y:354.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:546.45,y:376.4,rotation:2.1478,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.05,y:383.3,rotation:0.6662,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.9754,x:554.05,y:353.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:546.8,y:375.85,rotation:2.2414,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.2,y:383.15,rotation:0.6959,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.0176,x:554.35,y:353.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:547.15,y:375.35,rotation:2.3341,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.4,y:383.05,rotation:0.7248,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.059,x:554.6,y:353.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:547.5,y:374.8,rotation:2.4277,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.55,y:382.95,rotation:0.7536,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.1021,x:554.85,y:353.2,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:547.8,y:374.3,rotation:2.5214,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.7,y:382.8,rotation:0.7825,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.1451,x:555.1,y:352.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:548.2,y:373.8,rotation:2.615,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.9,y:382.7,rotation:0.8113,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.1881,x:555.4,y:352.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:548.55,y:373.35,rotation:2.7078,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.05,y:382.6,rotation:0.8402,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.2295,x:555.65,y:352.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:548.95,y:372.85,rotation:2.8015,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.2,y:382.5,rotation:0.8699,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.2727,x:555.9,y:352.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:549.3,y:372.35,rotation:2.8951,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.4,y:382.35,rotation:0.8988,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.3159,x:556.15,y:352.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:549.65,y:371.85,rotation:2.9888,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.55,y:382.2,rotation:0.9276,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.3572,x:556.45,y:351.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:550,y:371.35,rotation:3.0816,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.7,y:382.1,rotation:0.9565,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.3994,x:556.7,y:351.6,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:550.35,y:370.85,rotation:3.1753,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:538.9,y:382,rotation:0.9853,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.4433,x:556.95,y:351.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:550.7,y:370.3,rotation:3.269,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.05,y:381.85,rotation:1.0142,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.4857,x:557.2,y:351.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:551.05,y:369.8,rotation:3.3618,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.2,y:381.8,rotation:1.0439,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.527,x:557.5,y:350.95,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:551.4,y:369.3,rotation:3.4555,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.4,y:381.65,rotation:1.0728,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.5701,x:557.75,y:350.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:551.8,y:368.8,rotation:3.5492,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.55,y:381.5,rotation:1.1016,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.6132,x:557.95,y:350.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:552.1,y:368.25,rotation:3.6422,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.7,y:381.4,rotation:1.1305,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.6546,x:558.25,y:350.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:552.5,y:367.8,rotation:3.7359,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.9,y:381.3,rotation:1.1593,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.6978,x:558.55,y:350.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:552.85,y:367.3,rotation:3.8297,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.05,y:381.15,rotation:1.1891,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.741,x:558.8,y:349.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:553.2,y:366.75,rotation:3.9225,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.2,y:381.1,rotation:1.2179,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.7831,x:559.05,y:349.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:553.55,y:366.3,rotation:4.0163,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.4,y:380.95,rotation:1.2468,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.8255,x:559.25,y:349.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:553.85,y:365.8,rotation:4.1092,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.55,y:380.8,rotation:1.2756,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.8686,x:559.6,y:349.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:554.2,y:365.25,rotation:4.203,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.7,y:380.7,rotation:1.3045,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.9102,x:559.8,y:348.9,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:554.6,y:364.75,rotation:4.2968,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:540.9,y:380.55,rotation:1.3334,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.9533,x:560.05,y:348.7,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:555,y:364.2,rotation:4.3898,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:541.05,y:380.45,rotation:1.3622,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.9954,x:560.35,y:348.45,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:555.35,y:363.75,rotation:4.4836,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:541.2,y:380.35,rotation:1.392,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:7.0377,x:560.6,y:348.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:555.7,y:363.2,rotation:4.5766,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:541.4,y:380.25,rotation:1.4208,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:7.0807,x:560.8,y:347.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:556,y:362.7,rotation:4.6712,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:541.5,y:380.05,rotation:1.4497,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.9805,x:560.15,y:348.45,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:555.45,y:363.3,rotation:4.5583,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:541.2,y:380.25,rotation:1.4156,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.88,x:559.45,y:349,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:554.75,y:363.9,rotation:4.4442,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:540.85,y:380.25,rotation:1.3789,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.7789,x:558.75,y:349.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:554,y:364.45,rotation:4.3303,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:540.45,y:380.4,rotation:1.3448,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.6785,x:558.1,y:349.95,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:553.4,y:365.05,rotation:4.2163,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:540.05,y:380.5,rotation:1.308,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.5773,x:557.4,y:350.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:552.7,y:365.65,rotation:4.1022,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:539.65,y:380.6,rotation:1.273,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.4768,x:556.75,y:351,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:551.95,y:366.15,rotation:3.9884,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:539.3,y:380.6,rotation:1.2372,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.3765,x:556.05,y:351.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:551.4,y:366.75,rotation:3.8744,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:538.9,y:380.75,rotation:1.2022,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.2754,x:555.5,y:351.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:550.6,y:367.35,rotation:3.7606,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:538.5,y:380.85,rotation:1.1664,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.1752,x:554.7,y:352.4,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:550.05,y:367.85,rotation:3.6458,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:538.15,y:380.9,rotation:1.1314,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:6.074,x:554.05,y:352.9,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:549.4,y:368.5,rotation:3.5327,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.75,y:381,rotation:1.0964,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.9737,x:553.35,y:353.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:548.7,y:369.05,rotation:3.4188,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:537.35,y:381.1,rotation:1.0605,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.8726,x:552.8,y:353.95,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:548.05,y:369.55,rotation:3.305,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.95,y:381.15,rotation:1.0256,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.7717,x:552.1,y:354.4,regX:0.2,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:547.3,y:370.2,rotation:3.1911,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.6,y:381.25,rotation:0.9897,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.6714,x:551.4,y:354.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:546.75,y:370.7,rotation:3.0773,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:536.2,y:381.35,rotation:0.9548,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.5704,x:550.65,y:355.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:545.95,y:371.3,rotation:2.9626,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.8,y:381.45,rotation:0.9189,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.471,x:549.95,y:355.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:545.3,y:371.85,rotation:2.8488,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.45,y:381.5,rotation:0.8839,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.3691,x:549.4,y:356.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:544.7,y:372.45,rotation:2.735,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:535.05,y:381.55,rotation:0.8481,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.2682,x:548.7,y:356.8,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:543.95,y:373.05,rotation:2.6212,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.65,y:381.7,rotation:0.8131,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.169,x:548.05,y:357.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:543.35,y:373.6,rotation:2.5074,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:534.2,y:381.7,rotation:0.7773,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:5.0671,x:547.25,y:357.85,regX:0.1,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:542.6,y:374.15,rotation:2.3928,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.8,y:381.75,rotation:0.7423,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.9671,x:546.7,y:358.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:542,y:374.75,rotation:2.279,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533.4,y:381.85,rotation:0.7073,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.8654,x:546,y:358.75,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:541.25,y:375.25,rotation:2.1653,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:533,y:381.95,rotation:0.6715,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.7653,x:545.35,y:359.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:540.65,y:375.85,rotation:2.0515,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.75,y:382.15,rotation:0.6365,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.6653,x:544.55,y:359.75,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:539.9,y:376.45,rotation:1.937,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:532.35,y:382.2,rotation:0.6006,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.5644,x:543.9,y:360.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:539.25,y:377,rotation:1.8233,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_35,p:{x:531.9,y:382.25,rotation:0.5657,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.4625,x:543.3,y:360.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:538.65,y:377.55,rotation:1.7095,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.6,y:382.4,rotation:0.5298,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.3626,x:542.65,y:361.2,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.95,y:378.15,rotation:1.5967,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:531.2,y:382.5,rotation:0.4948,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.2618,x:541.95,y:361.7,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:537.25,y:378.7,rotation:1.4829,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.8,y:382.6,rotation:0.459,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.1609,x:541.2,y:362.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:536.65,y:379.3,rotation:1.3675,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.4,y:382.6,rotation:0.424,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:4.061,x:540.65,y:362.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:535.9,y:379.85,rotation:1.2539,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:530.05,y:382.75,rotation:0.3891,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.9603,x:539.9,y:363.2,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_36,p:{x:535.25,y:380.35,rotation:1.1393,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.55,y:382.75,rotation:0.3532,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.8586,x:539.25,y:363.75,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:534.6,y:380.95,rotation:1.0256,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:529.25,y:382.9,rotation:0.3182,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.7578,x:538.55,y:364.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.95,y:381.5,rotation:0.9111,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.9,y:382.95,rotation:0.2824,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.657,x:537.8,y:364.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:533.25,y:382.05,rotation:0.7974,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528.45,y:383.1,rotation:0.2474,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.5563,x:537.2,y:365.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:532.6,y:382.65,rotation:0.6828,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:528,y:383.1,rotation:0.2116,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.4547,x:536.5,y:365.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.9,y:383.2,rotation:0.57,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.65,y:383.15,rotation:0.1766,regX:0,regY:0}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.3539,x:535.8,y:366.15,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:531.15,y:383.8,rotation:0.4555,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:527.35,y:383.35,rotation:0.1408,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.2541,x:535.15,y:366.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:530.5,y:384.3,rotation:0.341,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.95,y:383.4,rotation:0.1058,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.1534,x:534.4,y:367.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.9,y:384.85,rotation:0.2282,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.55,y:383.5,rotation:0.0691,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:3.0528,x:533.85,y:367.55,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:529.1,y:385.45,rotation:0.1137,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_35,p:{x:526.2,y:383.6,rotation:0.035,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.9519,x:533.1,y:368,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.75}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.8986,x:532.85,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.6}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.8443,x:532.65,y:368.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.5}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.791,x:532.3,y:368.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:528,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.35}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.7375,x:532,y:369.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.2}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.6841,x:531.75,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:525.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.63,x:531.5,y:369.85,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.95}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.5765,x:531.3,y:370.15,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.8}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.5231,x:530.95,y:370.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.65}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.4697,x:530.7,y:370.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:527.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.55}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.4155,x:530.5,y:371.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.4}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.3621,x:530.15,y:371.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.25}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.3087,x:529.95,y:371.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524.15}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.2554,x:529.6,y:371.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:524}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.2011,x:529.35,y:372.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.85}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.1478,x:529.05,y:372.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:526.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.75}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.0944,x:528.85,y:372.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.6}}]},1).to({state:[{t:this.instance_37,p:{rotation:2.0401,x:528.5,y:373,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.45}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.9876,x:528.35,y:373.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.3}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.9334,x:528.05,y:373.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.2}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.8801,x:527.8,y:374.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:523.05}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.8267,x:527.55,y:374.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.9}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.7724,x:527.3,y:374.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:525,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.8}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.7191,x:527,y:374.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.65}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.6649,x:526.65,y:375.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.5}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.6115,x:526.35,y:375.45,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.4}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.5582,x:526.2,y:375.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.25}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.5039,x:525.95,y:376.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:522.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.4506,x:525.55,y:376.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:524.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.95}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.3972,x:525.3,y:376.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.85}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.343,x:525.1,y:376.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.7}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.2897,x:524.8,y:377.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.55}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.2363,x:524.5,y:377.5,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.45}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.1821,x:524.2,y:377.8,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.3}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.1288,x:523.95,y:378.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:523.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.15}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.0763,x:523.7,y:378.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:521.05}}]},1).to({state:[{t:this.instance_37,p:{rotation:1.0221,x:523.5,y:378.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.9}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.9688,x:523.25,y:379,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.75}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.9146,x:522.85,y:379.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.6}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.8603,x:522.6,y:379.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.5}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.807,x:522.4,y:379.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.35}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.7537,x:522.05,y:380.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:522,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.2}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.6994,x:521.8,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:520.1}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.6461,x:521.55,y:380.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.95}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.5928,x:521.35,y:381.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.8}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.5386,x:521,y:381.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.7}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.4852,x:520.7,y:381.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.55}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.4319,x:520.45,y:381.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:521.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.4}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.3777,x:520.3,y:382.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.25}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.3244,x:519.9,y:382.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519.15}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.271,x:519.65,y:382.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:519}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.2168,x:519.4,y:383.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.85}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.1635,x:519.1,y:383.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.75}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.1102,x:518.85,y:383.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:520.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.6}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.0568,x:518.55,y:383.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.45}}]},1).to({state:[{t:this.instance_37,p:{rotation:0.0035,x:518.4,y:384.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.35}}]},1).to({state:[{t:this.instance_37,p:{rotation:-0.049,x:518.05,y:384.55,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.2}}]},1).to({state:[{t:this.instance_37,p:{rotation:-0.1023,x:517.7,y:384.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:518.05}}]},1).to({state:[{t:this.instance_37,p:{rotation:-0.1565,x:517.5,y:385.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:517.9}}]},1).to({state:[{t:this.instance_37,p:{rotation:-0.2098,x:517.3,y:385.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:517.8}}]},1).to({state:[{t:this.instance_37,p:{rotation:-0.2649,x:517,y:385.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_36,p:{x:519,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_38,p:{x:517.65}}]},1).to({state:[]},1).wait(1277));

	// rocking_chair
	this.instance_39 = new lib.Tween3("synched",0);
	this.instance_39.setTransform(520,384);

	this.instance_40 = new lib.Tween2("synched",0);
	this.instance_40.setTransform(523,384);

	this.instance_41 = new lib.Tween1("synched",0);
	this.instance_41.setTransform(518,384);

	this.instance_42 = new lib.Tween4("synched",0);
	this.instance_42.setTransform(525.75,383.65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_41,p:{rotation:0,x:518,y:384,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523,y:384,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520,y:384,rotation:0,regX:0,regY:0}}]}).to({state:[{t:this.instance_41,p:{rotation:0.0551,x:518.35,y:383.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.15,y:384.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.15,y:384,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.111,x:518.65,y:383.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.35,y:384.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.3,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.167,x:519,y:383.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.5,y:384.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.45,y:384.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.2221,x:519.35,y:382.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.7,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.6,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.278,x:519.65,y:382.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.85,y:384.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.75,y:384.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.334,x:520,y:382.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524,y:384.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:520.9,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.3891,x:520.35,y:382.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.2,y:384.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.05,y:384.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.445,x:520.65,y:381.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.35,y:384.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.2,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.501,x:521,y:381.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.55,y:384.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.35,y:384.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.556,x:521.35,y:381.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.7,y:384.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.5,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.612,x:521.65,y:380.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.9,y:384.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.65,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.668,x:522,y:380.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.05,y:384.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.8,y:384.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.723,x:522.35,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.2,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:521.95,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.779,x:522.65,y:380.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.4,y:384.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.1,y:384.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.835,x:523,y:379.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.55,y:384.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.2,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.89,x:523.35,y:379.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.75,y:384.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.35,y:384.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.946,x:523.65,y:379.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.9,y:384.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.5,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.0011,x:524,y:378.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.05,y:384.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.65,y:384.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.057,x:524.35,y:378.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.25,y:384.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.8,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.113,x:524.65,y:378.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.4,y:384.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:522.95,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.169,x:525,y:378.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.6,y:384.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.1,y:384.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.2241,x:525.35,y:377.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.75,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.25,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.28,x:525.65,y:377.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.95,y:385,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.4,y:384.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.336,x:526,y:377.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.1,y:385.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.55,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.3911,x:526.35,y:377,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.25,y:385.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.7,y:384.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.4471,x:526.7,y:376.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.45,y:385.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:523.85,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.5022,x:527,y:376.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.6,y:385.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524,y:384.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.5581,x:527.35,y:376.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.8,y:385.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.15,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.6141,x:527.7,y:375.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.95,y:385.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.3,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.6692,x:528,y:375.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.1,y:385.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.45,y:384.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.7252,x:528.35,y:375.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.3,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.6,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.7812,x:528.7,y:375.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.45,y:385.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.75,y:384.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.8363,x:529,y:374.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.65,y:385.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:524.9,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.8923,x:529.35,y:374.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.8,y:385.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.05,y:384.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.9482,x:529.7,y:374.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529,y:385.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.2,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.0034,x:530,y:373.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.15,y:385.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.35,y:384.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.0594,x:530.35,y:373.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.3,y:385.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.5,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.1153,x:530.7,y:373.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.5,y:385.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.65,y:384.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.1705,x:531,y:373.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.65,y:385.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.8,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.2265,x:531.35,y:372.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.85,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:525.95,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.2816,x:531.7,y:372.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530,y:385.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.1,y:384.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.3376,x:532,y:372.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.15,y:385.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.25,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.3936,x:532.35,y:372,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.35,y:385.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.4,y:384.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.4487,x:532.7,y:371.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.5,y:385.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.55,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.5047,x:533,y:371.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.65,y:385,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.5607,x:533.35,y:371.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.85,y:386.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.8,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.6159,x:533.7,y:370.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.05,y:386.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.95,y:385.05,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.6719,x:534,y:370.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.2,y:386.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.1,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.727,x:534.35,y:370.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.35,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.25,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.783,x:534.7,y:370.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.55,y:386.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.4,y:385.1,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.8382,x:535,y:369.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.7,y:386.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.55,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.8942,x:535.35,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.9,y:386.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.7,y:385.15,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.9502,x:535.7,y:369.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.05,y:386.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.85,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.0054,x:536,y:368.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.2,y:386.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528,y:385.2,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.0614,x:536.35,y:368.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.4,y:386.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.15,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.1165,x:536.7,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.55,y:386.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.3,y:385.25,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.1726,x:537,y:368.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.75,y:386.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.45,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.2287,x:537.35,y:367.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.9,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.6,y:385.3,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.2838,x:537.7,y:367.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.1,y:386.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.75,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.3399,x:538,y:367.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.25,y:386.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.9,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.3951,x:538.35,y:366.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.4,y:386.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.05,y:385.35,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.4511,x:538.7,y:366.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.6,y:386.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.2,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.5063,x:539,y:366.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.75,y:386.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.35,y:385.4,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.5623,x:539.35,y:366.15,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.95,y:386.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.5,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.6175,x:539.7,y:365.85,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.1,y:386.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.65,y:385.45,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.6736,x:540,y:365.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.25,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.8,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.7296,x:540.35,y:365.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.45,y:386.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.95,y:385.5,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.7848,x:540.7,y:365,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.6,y:387,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.1,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.8409,x:541.05,y:364.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.8,y:387.05,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.25,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.8961,x:541.35,y:364.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.95,y:387.1,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.4,y:385.55,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.9522,x:541.7,y:364.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.15,y:387.15,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.55,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.0074,x:542.05,y:363.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.3,y:387.2,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.7,y:385.6,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.0635,x:542.35,y:363.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.45,y:387.25,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.85,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.1188,x:542.7,y:363.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.65,y:387.3,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531,y:385.65,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.1748,x:543.05,y:363.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.8,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.1,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.2301,x:543.35,y:362.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536,y:387.35,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.25,y:385.7,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.2862,x:543.7,y:362.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.15,y:387.4,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.4,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.3414,x:544.05,y:362.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.3,y:387.45,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.55,y:385.75,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.3975,x:544.35,y:361.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.5,y:387.5,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.7,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.4528,x:544.7,y:361.65,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.65,y:387.55,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.85,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.5089,x:545.05,y:361.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.85,y:387.6,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532,y:385.8,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.5641,x:545.35,y:361.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537,y:387.65,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.15,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.6202,x:545.7,y:360.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.2,y:387.7,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.3,y:385.85,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.6756,x:546.05,y:360.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.35,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.45,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.7317,x:546.35,y:360.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.5,y:387.75,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.6,y:385.9,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.7869,x:546.7,y:360,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.7,y:387.8,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.75,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.8422,x:547.05,y:359.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.85,y:387.85,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.9,y:385.95,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.8984,x:547.35,y:359.45,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:538.05,y:387.9,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.05,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.9546,x:547.7,y:359.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:538.2,y:387.95,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.2,y:386,rotation:0,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.996,x:547.95,y:359,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:538.55,y:387.45,rotation:0.0927,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.35,y:385.9,rotation:0.0289,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.038,x:548.3,y:358.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:538.9,y:386.95,rotation:0.1862,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.55,y:385.75,rotation:0.0577,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.081,x:548.55,y:358.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:539.25,y:386.45,rotation:0.2798,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.7,y:385.65,rotation:0.0866,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.1231,x:548.75,y:358.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:539.6,y:385.95,rotation:0.3733,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.85,y:385.55,rotation:0.1154,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.167,x:549.05,y:358.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:540,y:385.45,rotation:0.4669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.05,y:385.4,rotation:0.1443,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.2084,x:549.3,y:357.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:540.35,y:384.9,rotation:0.5604,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.2,y:385.3,rotation:0.174,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.2515,x:549.6,y:357.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:540.7,y:384.4,rotation:0.654,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.35,y:385.15,rotation:0.2028,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.2944,x:549.9,y:357.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:541.05,y:383.9,rotation:0.7466,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.55,y:385.05,rotation:0.2317,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.3366,x:550.1,y:357.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:541.4,y:383.4,rotation:0.8402,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.7,y:384.95,rotation:0.2605,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.3787,x:550.4,y:357,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:541.75,y:382.9,rotation:0.9338,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.85,y:384.8,rotation:0.2894,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.4218,x:550.65,y:356.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:542.1,y:382.4,rotation:1.0273,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.05,y:384.7,rotation:0.3182,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.4647,x:550.9,y:356.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:542.45,y:381.9,rotation:1.1209,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.2,y:384.6,rotation:0.348,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.5069,x:551.2,y:356.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:542.9,y:381.45,rotation:1.2136,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.35,y:384.45,rotation:0.3768,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.55,x:551.45,y:356.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:543.25,y:380.95,rotation:1.3063,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.55,y:384.35,rotation:0.4057,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.5922,x:551.7,y:355.9,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:543.6,y:380.45,rotation:1.3999,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.7,y:384.25,rotation:0.4345,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.6344,x:551.95,y:355.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:543.95,y:379.9,rotation:1.4934,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.85,y:384.1,rotation:0.4634,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.6774,x:552.2,y:355.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:544.3,y:379.35,rotation:1.587,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.05,y:384,rotation:0.4922,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.7196,x:552.5,y:355.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:544.65,y:378.9,rotation:1.6806,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.2,y:383.9,rotation:0.5219,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.7618,x:552.75,y:355,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:545,y:378.4,rotation:1.7742,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.35,y:383.75,rotation:0.5508,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.8049,x:553,y:354.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:545.35,y:377.9,rotation:1.8669,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.55,y:383.65,rotation:0.5796,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.8472,x:553.25,y:354.55,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:545.7,y:377.4,rotation:1.9605,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.7,y:383.5,rotation:0.6085,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.8902,x:553.55,y:354.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:546.1,y:376.9,rotation:2.0541,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.85,y:383.4,rotation:0.6374,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.9315,x:553.8,y:354.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:546.45,y:376.4,rotation:2.1478,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.05,y:383.3,rotation:0.6662,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.9754,x:554.05,y:353.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:546.8,y:375.85,rotation:2.2414,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.2,y:383.15,rotation:0.6959,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.0176,x:554.35,y:353.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:547.15,y:375.35,rotation:2.3341,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.4,y:383.05,rotation:0.7248,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.059,x:554.6,y:353.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:547.5,y:374.8,rotation:2.4277,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.55,y:382.95,rotation:0.7536,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.1021,x:554.85,y:353.2,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:547.8,y:374.3,rotation:2.5214,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.7,y:382.8,rotation:0.7825,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.1451,x:555.1,y:352.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:548.2,y:373.8,rotation:2.615,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.9,y:382.7,rotation:0.8113,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.1881,x:555.4,y:352.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:548.55,y:373.35,rotation:2.7078,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.05,y:382.6,rotation:0.8402,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.2295,x:555.65,y:352.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:548.95,y:372.85,rotation:2.8015,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.2,y:382.5,rotation:0.8699,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.2727,x:555.9,y:352.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:549.3,y:372.35,rotation:2.8951,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.4,y:382.35,rotation:0.8988,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.3159,x:556.15,y:352.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:549.65,y:371.85,rotation:2.9888,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.55,y:382.2,rotation:0.9276,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.3572,x:556.45,y:351.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:550,y:371.35,rotation:3.0816,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.7,y:382.1,rotation:0.9565,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.3994,x:556.7,y:351.6,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:550.35,y:370.85,rotation:3.1753,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:538.9,y:382,rotation:0.9853,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.4433,x:556.95,y:351.4,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:550.7,y:370.3,rotation:3.269,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.05,y:381.85,rotation:1.0142,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.4857,x:557.2,y:351.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:551.05,y:369.8,rotation:3.3618,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.2,y:381.8,rotation:1.0439,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.527,x:557.5,y:350.95,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:551.4,y:369.3,rotation:3.4555,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.4,y:381.65,rotation:1.0728,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.5701,x:557.75,y:350.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:551.8,y:368.8,rotation:3.5492,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.55,y:381.5,rotation:1.1016,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.6132,x:557.95,y:350.5,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:552.1,y:368.25,rotation:3.6422,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.7,y:381.4,rotation:1.1305,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.6546,x:558.25,y:350.25,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:552.5,y:367.8,rotation:3.7359,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.9,y:381.3,rotation:1.1593,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.6978,x:558.55,y:350.05,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:552.85,y:367.3,rotation:3.8297,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.05,y:381.15,rotation:1.1891,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.741,x:558.8,y:349.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:553.2,y:366.75,rotation:3.9225,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.2,y:381.1,rotation:1.2179,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.7831,x:559.05,y:349.6,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:553.55,y:366.3,rotation:4.0163,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.4,y:380.95,rotation:1.2468,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.8255,x:559.25,y:349.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:553.85,y:365.8,rotation:4.1092,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.55,y:380.8,rotation:1.2756,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.8686,x:559.6,y:349.15,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:554.2,y:365.25,rotation:4.203,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.7,y:380.7,rotation:1.3045,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.9102,x:559.8,y:348.9,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:554.6,y:364.75,rotation:4.2968,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:540.9,y:380.55,rotation:1.3334,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.9533,x:560.05,y:348.7,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:555,y:364.2,rotation:4.3898,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:541.05,y:380.45,rotation:1.3622,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.9954,x:560.35,y:348.45,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:555.35,y:363.75,rotation:4.4836,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:541.2,y:380.35,rotation:1.392,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:7.0377,x:560.6,y:348.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:555.7,y:363.2,rotation:4.5766,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:541.4,y:380.25,rotation:1.4208,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:7.0807,x:560.8,y:347.85,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:556,y:362.7,rotation:4.6712,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:541.5,y:380.05,rotation:1.4497,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.9805,x:560.15,y:348.45,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:555.45,y:363.3,rotation:4.5583,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:541.2,y:380.25,rotation:1.4156,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.88,x:559.45,y:349,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:554.75,y:363.9,rotation:4.4442,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:540.85,y:380.25,rotation:1.3789,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.7789,x:558.75,y:349.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:554,y:364.45,rotation:4.3303,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:540.45,y:380.4,rotation:1.3448,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.6785,x:558.1,y:349.95,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:553.4,y:365.05,rotation:4.2163,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:540.05,y:380.5,rotation:1.308,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.5773,x:557.4,y:350.5,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:552.7,y:365.65,rotation:4.1022,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:539.65,y:380.6,rotation:1.273,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.4768,x:556.75,y:351,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:551.95,y:366.15,rotation:3.9884,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:539.3,y:380.6,rotation:1.2372,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.3765,x:556.05,y:351.35,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:551.4,y:366.75,rotation:3.8744,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:538.9,y:380.75,rotation:1.2022,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.2754,x:555.5,y:351.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:550.6,y:367.35,rotation:3.7606,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:538.5,y:380.85,rotation:1.1664,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.1752,x:554.7,y:352.4,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:550.05,y:367.85,rotation:3.6458,regY:0.1,regX:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:538.15,y:380.9,rotation:1.1314,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:6.074,x:554.05,y:352.9,regX:0.1,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:549.4,y:368.5,rotation:3.5327,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.75,y:381,rotation:1.0964,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.9737,x:553.35,y:353.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:548.7,y:369.05,rotation:3.4188,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:537.35,y:381.1,rotation:1.0605,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.8726,x:552.8,y:353.95,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:548.05,y:369.55,rotation:3.305,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.95,y:381.15,rotation:1.0256,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.7717,x:552.1,y:354.4,regX:0.2,regY:0.2,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:547.3,y:370.2,rotation:3.1911,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.6,y:381.25,rotation:0.9897,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.6714,x:551.4,y:354.85,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:546.75,y:370.7,rotation:3.0773,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:536.2,y:381.35,rotation:0.9548,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.5704,x:550.65,y:355.3,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:545.95,y:371.3,rotation:2.9626,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.8,y:381.45,rotation:0.9189,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.471,x:549.95,y:355.8,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:545.3,y:371.85,rotation:2.8488,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.45,y:381.5,rotation:0.8839,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.3691,x:549.4,y:356.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:544.7,y:372.45,rotation:2.735,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:535.05,y:381.55,rotation:0.8481,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.2682,x:548.7,y:356.8,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:543.95,y:373.05,rotation:2.6212,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.65,y:381.7,rotation:0.8131,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.169,x:548.05,y:357.3,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:543.35,y:373.6,rotation:2.5074,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:534.2,y:381.7,rotation:0.7773,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:5.0671,x:547.25,y:357.85,regX:0.1,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:542.6,y:374.15,rotation:2.3928,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.8,y:381.75,rotation:0.7423,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.9671,x:546.7,y:358.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:542,y:374.75,rotation:2.279,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533.4,y:381.85,rotation:0.7073,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.8654,x:546,y:358.75,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:541.25,y:375.25,rotation:2.1653,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:533,y:381.95,rotation:0.6715,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.7653,x:545.35,y:359.25,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:540.65,y:375.85,rotation:2.0515,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.75,y:382.15,rotation:0.6365,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.6653,x:544.55,y:359.75,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:539.9,y:376.45,rotation:1.937,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:532.35,y:382.2,rotation:0.6006,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.5644,x:543.9,y:360.25,regX:0.1,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:539.25,y:377,rotation:1.8233,regY:0.1,regX:0,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_39,p:{x:531.9,y:382.25,rotation:0.5657,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.4625,x:543.3,y:360.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:538.65,y:377.55,rotation:1.7095,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.6,y:382.4,rotation:0.5298,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.3626,x:542.65,y:361.2,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.95,y:378.15,rotation:1.5967,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:531.2,y:382.5,rotation:0.4948,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.2618,x:541.95,y:361.7,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:537.25,y:378.7,rotation:1.4829,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.8,y:382.6,rotation:0.459,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.1609,x:541.2,y:362.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:536.65,y:379.3,rotation:1.3675,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.4,y:382.6,rotation:0.424,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:4.061,x:540.65,y:362.8,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:535.9,y:379.85,rotation:1.2539,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:530.05,y:382.75,rotation:0.3891,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.9603,x:539.9,y:363.2,regX:0.2,regY:0.1,scaleX:0.9999,scaleY:0.9999}},{t:this.instance_40,p:{x:535.25,y:380.35,rotation:1.1393,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.55,y:382.75,rotation:0.3532,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.8586,x:539.25,y:363.75,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:534.6,y:380.95,rotation:1.0256,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:529.25,y:382.9,rotation:0.3182,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.7578,x:538.55,y:364.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.95,y:381.5,rotation:0.9111,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.9,y:382.95,rotation:0.2824,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.657,x:537.8,y:364.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:533.25,y:382.05,rotation:0.7974,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528.45,y:383.1,rotation:0.2474,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.5563,x:537.2,y:365.25,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:532.6,y:382.65,rotation:0.6828,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:528,y:383.1,rotation:0.2116,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.4547,x:536.5,y:365.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.9,y:383.2,rotation:0.57,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.65,y:383.15,rotation:0.1766,regX:0,regY:0}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.3539,x:535.8,y:366.15,regX:0.2,regY:0.2,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:531.15,y:383.8,rotation:0.4555,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:527.35,y:383.35,rotation:0.1408,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.2541,x:535.15,y:366.6,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:530.5,y:384.3,rotation:0.341,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.95,y:383.4,rotation:0.1058,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.1534,x:534.4,y:367.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.9,y:384.85,rotation:0.2282,regY:0.1,regX:0.1,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.55,y:383.5,rotation:0.0691,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:3.0528,x:533.85,y:367.55,regX:0.2,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:529.1,y:385.45,rotation:0.1137,regY:0.1,regX:0,scaleX:1,scaleY:1}},{t:this.instance_39,p:{x:526.2,y:383.6,rotation:0.035,regX:0.1,regY:0.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.9519,x:533.1,y:368,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.75}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.8986,x:532.85,y:368.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.6}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.8443,x:532.65,y:368.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.5}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.791,x:532.3,y:368.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:528,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.35}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.7375,x:532,y:369.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.2}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.6841,x:531.75,y:369.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:525.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.63,x:531.5,y:369.85,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.95}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.5765,x:531.3,y:370.15,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.8}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.5231,x:530.95,y:370.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.65}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.4697,x:530.7,y:370.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:527.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.55}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.4155,x:530.5,y:371.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.4}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.3621,x:530.15,y:371.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.25}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.3087,x:529.95,y:371.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524.15}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.2554,x:529.6,y:371.8,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:524}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.2011,x:529.35,y:372.1,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.85}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.1478,x:529.05,y:372.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:526.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.75}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.0944,x:528.85,y:372.8,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.6}}]},1).to({state:[{t:this.instance_41,p:{rotation:2.0401,x:528.5,y:373,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.45}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.9876,x:528.35,y:373.4,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.3}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.9334,x:528.05,y:373.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.2}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.8801,x:527.8,y:374.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:523.05}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.8267,x:527.55,y:374.35,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.9}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.7724,x:527.3,y:374.55,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:525,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.8}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.7191,x:527,y:374.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.65}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.6649,x:526.65,y:375.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.5}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.6115,x:526.35,y:375.45,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.4}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.5582,x:526.2,y:375.75,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.25}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.5039,x:525.95,y:376.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:522.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.4506,x:525.55,y:376.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:524.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.95}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.3972,x:525.3,y:376.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.85}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.343,x:525.1,y:376.95,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.7}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.2897,x:524.8,y:377.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.55,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.55}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.2363,x:524.5,y:377.5,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.45}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.1821,x:524.2,y:377.8,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.3}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.1288,x:523.95,y:378.05,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:523.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.15}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.0763,x:523.7,y:378.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:521.05}}]},1).to({state:[{t:this.instance_41,p:{rotation:1.0221,x:523.5,y:378.7,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.9}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.9688,x:523.25,y:379,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.75}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.9146,x:522.85,y:379.2,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.6}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.8603,x:522.6,y:379.5,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.5}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.807,x:522.4,y:379.85,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.35}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.7537,x:522.05,y:380.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:522,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.2}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.6994,x:521.8,y:380.35,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.85,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:520.1}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.6461,x:521.55,y:380.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.7,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.95}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.5928,x:521.35,y:381.05,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.5,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.8}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.5386,x:521,y:381.25,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.35,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.7}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.4852,x:520.7,y:381.55,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.2,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.55}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.4319,x:520.45,y:381.9,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:521.05,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.4}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.3777,x:520.3,y:382.2,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.9,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.25}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.3244,x:519.9,y:382.4,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.75,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519.15}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.271,x:519.65,y:382.7,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.6,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:519}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.2168,x:519.4,y:383.1,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.4,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.85}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.1635,x:519.1,y:383.3,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.25,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.75}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.1102,x:518.85,y:383.6,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:520.1,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.6}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.0568,x:518.55,y:383.95,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.95,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.45}}]},1).to({state:[{t:this.instance_41,p:{rotation:0.0035,x:518.4,y:384.3,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.8,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.35}}]},1).to({state:[{t:this.instance_41,p:{rotation:-0.049,x:518.05,y:384.55,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.65,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.2}}]},1).to({state:[{t:this.instance_41,p:{rotation:-0.1023,x:517.7,y:384.75,regX:0,regY:0,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.45,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:518.05}}]},1).to({state:[{t:this.instance_41,p:{rotation:-0.1565,x:517.5,y:385.15,regX:0,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.3,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:517.9}}]},1).to({state:[{t:this.instance_41,p:{rotation:-0.2098,x:517.3,y:385.45,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519.15,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:517.8}}]},1).to({state:[{t:this.instance_41,p:{rotation:-0.2649,x:517,y:385.65,regX:0.1,regY:0.1,scaleX:1,scaleY:1}},{t:this.instance_40,p:{x:519,y:386,rotation:0,regY:0,regX:0,scaleX:1,scaleY:1}},{t:this.instance_42,p:{x:517.65}}]},1).to({state:[]},1).wait(1769));

	// mug
	this.instance_43 = new lib.mug();

	this.timeline.addTween(cjs.Tween.get(this.instance_43).to({_off:true},241).wait(251).to({_off:false},0).to({_off:true},241).wait(1277));

	// plate
	this.instance_44 = new lib.saucer();

	this.timeline.addTween(cjs.Tween.get(this.instance_44).wait(241).to({_off:true},492).wait(1277));

	// lamp
	this.instance_45 = new lib.lamp();
	this.instance_45.setTransform(0,21);

	this.timeline.addTween(cjs.Tween.get(this.instance_45).wait(241).to({_off:true},492).wait(1277));

	// table
	this.instance_46 = new lib.table();
	this.instance_46.setTransform(-1,22);

	this.timeline.addTween(cjs.Tween.get(this.instance_46).wait(241).to({_off:true},492).wait(1277));

	// picture_frame
	this.instance_47 = new lib.picture();
	this.instance_47.setTransform(7.6,7.55,1,1,-1.7331);

	this.timeline.addTween(cjs.Tween.get(this.instance_47).wait(241).to({_off:true},492).wait(1277));

	// fire_copy_copy
	this.instance_48 = new lib.fire_1();
	this.instance_48.setTransform(482.4,375.5,1,1,0,0,0,512,384);

	this.timeline.addTween(cjs.Tween.get(this.instance_48).wait(732).to({_off:true},1).wait(1277));

	// fire_copy
	this.instance_49 = new lib.fire_1();
	this.instance_49.setTransform(493,364.7,1,1,0,0,0,512,384);

	this.timeline.addTween(cjs.Tween.get(this.instance_49).wait(732).to({_off:true},1).wait(1277));

	// fire
	this.instance_50 = new lib.fire_1();
	this.instance_50.setTransform(493,378,1,1,0,0,0,512,384);

	this.timeline.addTween(cjs.Tween.get(this.instance_50).wait(732).to({_off:true},1).wait(1277));

	// wood_in_fireplace
	this.instance_51 = new lib.wood();

	this.timeline.addTween(cjs.Tween.get(this.instance_51).wait(241).to({_off:true},492).wait(1277));

	// cottage_wall
	this.instance_52 = new lib.cottagewall();

	this.timeline.addTween(cjs.Tween.get(this.instance_52).wait(320).to({_off:true},413).wait(1277));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(479,287.6,962.5,575.6);
// library properties:
lib.properties = {
	id: 'A73254BAD267A54E8801E29CAB37B58C',
	width: 1024,
	height: 768,
	fps: 30,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/cottage frog_atlas_1.png", id:"cottage frog_atlas_1"},
		{src:"images/cottage frog_atlas_2.png", id:"cottage frog_atlas_2"},
		{src:"images/cottage frog_atlas_3.png", id:"cottage frog_atlas_3"},
		{src:"images/cottage frog_atlas_4.png", id:"cottage frog_atlas_4"},
		{src:"images/cottage frog_atlas_5.png", id:"cottage frog_atlas_5"},
		{src:"images/cottage frog_atlas_6.png", id:"cottage frog_atlas_6"},
		{src:"images/cottage frog_atlas_7.png", id:"cottage frog_atlas_7"},
		{src:"images/cottage frog_atlas_8.png", id:"cottage frog_atlas_8"},
		{src:"images/cottage frog_atlas_9.png", id:"cottage frog_atlas_9"},
		{src:"images/cottage frog_atlas_10.png", id:"cottage frog_atlas_10"},
		{src:"images/cottage frog_atlas_11.png", id:"cottage frog_atlas_11"},
		{src:"images/cottage frog_atlas_12.png", id:"cottage frog_atlas_12"},
		{src:"images/cottage frog_atlas_13.png", id:"cottage frog_atlas_13"},
		{src:"images/cottage frog_atlas_14.png", id:"cottage frog_atlas_14"},
		{src:"images/cottage frog_atlas_15.png", id:"cottage frog_atlas_15"},
		{src:"images/cottage frog_atlas_16.png", id:"cottage frog_atlas_16"},
		{src:"sounds/_20FallTheSmellOfMushroom.mp3", id:"_20FallTheSmellOfMushroom"},
		{src:"sounds/DaytimeForrestBonfire.mp3", id:"DaytimeForrestBonfire"},
		{src:"sounds/KettleWhistleSoundBiblecom1233180335.mp3", id:"KettleWhistleSoundBiblecom1233180335"},
		{src:"sounds/soundeffectdoorknocksingle200531.mp3", id:"soundeffectdoorknocksingle200531"},
		{src:"sounds/WaterPourIntoHalfFullSink.mp3", id:"WaterPourIntoHalfFullSink"},
		{src:"sounds/WaterPourIntoSurgicalTray.mp3", id:"WaterPourIntoSurgicalTray"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['A73254BAD267A54E8801E29CAB37B58C'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;