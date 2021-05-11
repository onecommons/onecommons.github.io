(function (cjs, an) {

	var p; // shortcut to reference prototypes
	var lib={};var ss={};var img={};
	lib.ssMetadata = [];
	
	
	(lib.AnMovieClip = function(){
		this.actionFrames = [];
		this.ignorePause = false;
		this.gotoAndPlay = function(positionOrLabel){
			cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
		}
		this.play = function(){
			cjs.MovieClip.prototype.play.call(this);
		}
		this.gotoAndStop = function(positionOrLabel){
			cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
		}
		this.stop = function(){
			cjs.MovieClip.prototype.stop.call(this);
		}
	}).prototype = p = new cjs.MovieClip();
	// symbols:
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
		this.shape = new cjs.Shape();
		this.shape.graphics.lf(["#FFFFFF","#F6F6F7","#C9CACF","#A1A4AC","#81848F","#666A77","#525664","#434756","#393D4D","#333748","#323646"],[0,0.008,0.055,0.106,0.161,0.22,0.29,0.373,0.471,0.612,1],-1330,0,1330,0).s().p("EjPzA+gMAAAh8/MGfnAAAMAAAB8/g");
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = p = new cjs.MovieClip();
	p.nominalBounds = new cjs.Rectangle(-1330,-400,2660,800);
	
	
	(lib.icon12 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AgZD4QgEgBgDgEQgDgEABgFIAJg/QgPgIgJgOQgJgPAAgRQAAgYASgRQARgRAXAAQAZAAARARQARASAAAYQAAARgJAOQgJAOgPAHIAJBAQAAAAABABQAAAAAAAAQAAAAAAAAQgBABAAAAIAAAAQAAAFgDADQgDAEgFAAgABeAMQgFAAgDgEQgDgDAAgFIAAhdQAAgigYgZQgZgYgiAAQghAAgYAYQgZAZAAAiIAABdQAAAFgDADQgDAEgFAAIgwAAQgFAAgDgEQgDgDAAgFIAAhdQAAhAAtgsQAsgtA/gBQBAABAsAtQAtAsAABAIAABdQAAAFgDADQgDAEgFAAg");
		this.shape.setTransform(0.025,-3.525);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#E0E0E0").s().p("AiNClQgYAAgRgRQgSgRAAgZIAAjTQAAgZASgRQARgRAYAAIEbAAQAYAAARARQASARAAAZIAADTQAAAZgSARQgRARgYAAg");
		this.shape_1.setTransform(0.025,11.825);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon12, new cjs.Rectangle(-20,-28.3,40.1,56.7), null);
	
	
	(lib.icon11 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f().s("#3CB8EF").ss(1.5).p("ACikRIgMAtQgCAFADAEQACAEAFACQAFABAEgCQAEgDABgFIAMgtQABgFgCgEQgDgEgFgBQgEgBgEACQgEACgBAFgAi4CcQgdANgdgKQgdgKgQgbQgRgdAJghQAJggAegRIBjg4ICajDQAJgRATAAQATAAALASIArBKIAtgCQAIgCADAHIAXApQADAFgDAHIgZAlIAnBDQAFAIAAAHQABAPgKAKQgKALgOABIjeAsIAPAaQACAEgBAFQgCAEgEACIgeASIAkA/QAJARgFATQgGASgRAJQgRAKgTgGQgSgFgJgRgABuiOIAcAwIAOgVIgQgcgAANjjQgBAEgEAAICQD4IAGgBQADAAACgCQAEgCACgFQABgFgCgEIiHjpIgEgEQgJgGgHAKgAEZjnIhAAkQgEADgBAFQgBAFACAEQAFAIAKgEIBBgkQAFgCABgFQABgEgDgEQgDgFgEgCQgFgBgEACgAEThuIgtgMQgFgCgEACQgFACgBAFQgDAMAKADIACABIAtAMQAFABAEgCQAFgDABgFQABgLgKgDgAiHgiIA9BqIDLgpIiGjogAhIB3IgMgVIgUAMIAMAVgAiYBIQgCgEABgFQACgFAEgCIAAgBQAFgCAEACQAFACACAEQACAEgBAFQgCAEgEACQgEADgFgCQgFgBgCgEgAitBUQgCgEgFgCQgFgBgEACIgUAMQgFACgEgBQgFgBgCgFQgCgEgEgBQgFgCgEACQgEACgCAFQgCAFACAEIABABQAIAMAOAEQANADANgHIAUgMQAEgBABgEQABgFgCgEgAh8B7IgoAXIA6BmQAFAIAJACQAKADAIgFQAIgFADgKQACgJgFgIgAkJBuQALAVAYAGQAXAHAVgMIBbg0Ig6hkIhbAzQgVAMgGAXQgGAYAMAUg");
		this.shape.setTransform(0.0287,0.0342);
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon11, new cjs.Rectangle(-32.5,-30.8,67.4,60.1), null);
	
	
	(lib.icon10 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f().s("#E0E0E0").p("ACwj6QgRABAAASQABASASgBIAvAAIhyByQgNANANAMQANANAMgNIByhyIAAAvQABASARAAQASAAAAgSIAAhYQAAgLgEgEQgFgFgLAAgAjDBgID6AAQAVABAAgTQAAgSgVAAIj8AAQgWABACASQABASAVgBgAjDCoIFNAAQAVAAAAgSQAAgSgVAAIlPAAQgVABABASQABASAVgBgABzjPIlgAAQgUAAgOAOQgOAOAAAUIAAFqQAAAUAOAOQAOAOAUAAIGeAAQAUAAAOgOQAOgOAAgUIAAkSAjDgKIBpAAQAUAAAAARQAAASgUAAIhpAAQgVAAAAgSQAAgRAVAAg");
		this.shape.setTransform(0.025,0.025);
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon10, new cjs.Rectangle(-29.6,-26.1,59.3,52.3), null);
	
	
	(lib.icon9 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AjyC1QgFAAgFgEQgEgEAAgGIAAlNQAAgGAEgEQAFgEAFAAIHlAAQAFAAAFAEQAEAEAAAGIAAFNQAAAGgEAEQgFAEgFAAgAjNCZIGeAAIiWiIIggAcQgLAKgQAAQgPAAgLgKIgfgbgAjjCHICViHIiViGgABQgBICUCFIAAkKgAgIAYQAEADAEAAQAFAAAEgDIDFiwImbAAg");
		this.shape.setTransform(0.025,0.025);
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon9, new cjs.Rectangle(-25.6,-18,51.3,36.1), null);
	
	
	(lib.icon8 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AimC6QgEgBgCgDQgCgEABgEQAAgDAEgDIBrhHQADgCAEAAQAEABACADQADAEgBAEQgBAEgDACIhrBIIgFABIgDAAgAj/CdQgEgBgCgDQgCgEABgEQABgDADgDICjhjQAIgFAFAIQACAEgBAEQgBADgDACIijBkQAAAAgBAAQAAABgBAAQgBAAAAAAQgBAAAAAAIgDAAgAjvBHQgEgBgCgDQgCgDABgEQABgDADgDIBrhHQAEgCAEABQAEAAACAEQACADgBAEQAAAEgEACIhrBHIgFACIgDgBgADTiFQgJgJAAgNQAAgMAJgJQAJgJANAAQAMAAAJAJQAJAJAAAMQAAANgJAJQgJAJgMAAQgNAAgJgJg");
		this.shape.setTransform(-9.08,5.9281);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#E0E0E0").s().p("Ah6DgQgDAAgCgDQgDgDABgFIAPhWIg9AFIgDgBQgDAAgDgEIgphGQgDgGADgEQAKgRAXggIhTgdQgEgBgCgFQgBgEACgEQAQgaAlgZQBDgvBlgNIAAAAQASgQAUgOQBCgpBfAEQBBADBHAYQAHACgBAJQgRBbgoBCIgCADQgmA9g4AfQgQAJgcAKIAAABQg9BRhJAkQgoATgeABgAgcByQggAHgiAEIgOBPQAfgGAigTQAzgdAtg2QgZAHg4ALgAgKipQgdASggAhQgTATgiAoQgsAzgmA8IAkA8QBCgDBIgOQA1gKAZgHQAsgMAdgQQAygbAkg3IhmisQhDAFguAegAjLhZQghAUgUAYIBLAaQAYgfASgWQAogtAPgQQhFANgyAfgADYgzQAZgtAOg4IAHgdQhHgXhCAAg");
		this.shape_1.setTransform(7.2278,-2.0426);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon8, new cjs.Rectangle(-35.4,-24.5,70.9,49.1), null);
	
	
	(lib.icon7 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AAKBVQgOgHgmgGQgqgHgUgqQgVgpASgmIAxAxQAKAJAIAAQAJABAKgJQAZgZAAgJQAAgIgYgaQgLgMgXgXQAngXAuAZQAvAagBAvQAAAeAIATQAIAWATARIAEAEIgCACIABABIhBA8QgOgagagKg");
		this.shape.setTransform(-9.8458,-10.1454);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#3CB8EF").s().p("AAeBgQghgihlhpIA8hAQB3B1ATAWQALANgBASQgBARgMAOQgMAMgSABIgCABQgRAAgMgMgAAsAuQgHAGAAAJQAAAJAHAHQAGAGAJAAQAJAAAHgGQAGgHAAgJQAAgJgGgGQgHgHgJAAQgJAAgGAHg");
		this.shape_1.setTransform(11.0042,11.4538);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon7, new cjs.Rectangle(-21.4,-22.2,42.9,44.4), null);
	
	
	(lib.icon6 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#E0E0E0").s().p("Ai5AxQhNgVAAgcQAAgcBNgTQBNgVBsABQBtgBBNAVQBNATAAAcQAAAchNAVQhNAThtABQhsgBhNgTg");
		this.shape.setTransform(0.025,-17.4);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#3CB8EF").s().p("AkGCuIAAlbIINAAIAAFbg");
		this.shape_1.setTransform(0.025,0.025);
	
		this.shape_2 = new cjs.Shape();
		this.shape_2.graphics.f("#3CB8EF").s().p("Ai5AxQhNgVAAgcQAAgbBNgVQBNgTBsAAQBtAABNATQBNAVAAAbQAAAchNAVQhNAThtAAQhsAAhNgTg");
		this.shape_2.setTransform(0.025,17.45);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon6, new cjs.Rectangle(-26.3,-24.2,52.7,48.5), null);
	
	
	(lib.icon5 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AgkAkQgPgPAAgVQAAgVAPgPQAQgPAUAAQAWAAAPAPQAPAPAAAVQAAAVgPAPQgPAQgWAAQgUAAgQgQg");
		this.shape.setTransform(13.125,15.125);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#3CB8EF").s().p("AgkAlQgPgPAAgWQAAgUAPgPQAQgQAUAAQAWAAAPAQQAPAPAAAUQAAAWgPAPQgPAPgWAAQgUAAgQgPg");
		this.shape_1.setTransform(13.125,-15.075);
	
		this.shape_2 = new cjs.Shape();
		this.shape_2.graphics.f("#3CB8EF").s().p("AgkAlQgPgPAAgWQAAgUAPgQQAPgPAVAAQAWAAAPAPQAPAQAAAUQAAAWgPAPQgQAPgVAAQgVAAgPgPg");
		this.shape_2.setTransform(-13.075,0.025);
	
		this.shape_3 = new cjs.Shape();
		this.shape_3.graphics.f("#3CB8EF").s().p("AiQAAIEWigIALAUIj0CMID0CNIgLAUg");
		this.shape_3.setTransform(-0.825,0.025);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon5, new cjs.Rectangle(-18.2,-20.2,36.5,40.5), null);
	
	
	(lib.icon4 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AgxhGIBihjIAADzIhiBgg");
		this.shape.setTransform(23.8,0.025);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#3CB8EF").s().p("AC9BhQgDgDAAgEIAAiyQAAgFADgDQAEgDAEAAQAEAAAEADQADADAAAFIAACyQAAAEgDADQgEADgEAAQgEAAgEgDgAB8BhQgEgDAAgEIAAiyQAAgFAEgDQADgDAEAAQAEAAADADQADADABAFIAACyQgBAEgDADQgDADgEAAQgEAAgDgDgAA6BhQgDgDAAgEIAAiyQAAgFADgDQADgDAEAAQAFAAADADQADADAAAFIAACyQAAAEgDADQgDADgFAAQgEAAgDgDgAgHBhQgDgDAAgEIAAiyQAAgFADgDQADgDAEAAQAEAAAEADQACADAAAFIAACyQAAAEgCADQgEADgEAAQgEAAgDgDgAhIBhQgEgDAAgEIAAiyQAAgFAEgDQADgDAEAAQAEAAAEADQADADAAAFIAACyQAAAEgDADQgEADgEAAQgEAAgDgDgAiKBhQgDgDAAgEIAAiyQAAgFADgDQADgDAEAAQAFAAADADQADADAAAFIAACyQAAAEgDADQgDADgFAAQgEAAgDgDgAjMBhQgCgDAAgEIAAiyQAAgFACgDQADgDAFAAQAFAAADADQACADAAAFIAACyQAAAEgCADQgDADgFAAQgFAAgDgDg");
		this.shape_1.setTransform(-5.1,5.425);
	
		this.shape_2 = new cjs.Shape();
		this.shape_2.graphics.f("#3CB8EF").s().p("AkeAyIBjhjIHaAAIhjBjg");
		this.shape_2.setTransform(0.025,-12.025);
	
		this.shape_3 = new cjs.Shape();
		this.shape_3.graphics.f("#E0E0E0").s().p("AjtB4IAAjvIHbAAIAADvg");
		this.shape_3.setTransform(-4.925,5);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon4, new cjs.Rectangle(-28.7,-17,57.5,34.1), null);
	
	
	(lib.icon2 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AioDsQgVAAgOgPQgPgPAAgVIAAjaQAAgVAPgOQAOgPAVAAIBUAAQAHAAAFAFQAFAFAAAHQAAAHgFAFQgFAFgHAAIhUAAQgHAAgFAFQgFAFAAAHIAADaQAAAHAFAFQAFAFAHAAIFRAAQAHAAAFgFQAFgFAAgHIAAjaQAAgHgFgFQgFgFgHAAIhVAAQgGgBgFgEQgEgFgBgGQAAgHAEgFQAFgFAHgBIBVAAQAVABAPAPQAPAOgBAUIAADaQAAAVgOAPQgPAPgVAAgAgMByIhUhUQgDgFAAgFQAAgGADgFQAFgFAGgBQAHgBAGAEIA3A3IAAkXQAAgHAFgFQAFgFAHAAQAGAAAFAFQAFAFAAAHIAAEXIA4g3QAGgFAGAAQAHAAAFAFQAFAFAAAHQgBAHgFAFIhUBUQgFAEgGAAQgHAAgFgEg");
		this.shape.setTransform(0.0258,0.025);
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon2, new cjs.Rectangle(-21.9,-23.5,43.9,47.1), null);
	
	
	(lib.CompoundPath_0 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f().s("#3CB8EF").ss(1,0,0,4).p("ADYAEQAGgCADgFQADgEAAgJQAAgIgDgFQgCgFgHgDIiMg3IAAAWICCAzQACAAAAADQAAACgCABIiCAxIAAAWgAAgiIIhdERIAeAAIBckRgAhLhcIAAAWIiCAxQgCABAAACQAAADACAAICCAyIAAAWIiLg3QgGgCgEgFQgDgGAAgHQAAgIADgFQADgGAHgCg");
		this.shape.setTransform(23.275,14.175);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f("#3CB8EF").s().p("Ag9CJIBdkRIAdAAIhcERgABMAkICCgxQABAAAAgBQAAAAAAgBQABAAAAAAQAAgBAAAAQAAgBAAgBQAAAAgBgBQAAAAAAAAQAAAAgBAAIiCgzIAAgWICMA3QAHADACAFQADAFAAAIQAAAJgDAEQgDAFgGACIiMA2gAjWACQgGgCgEgFQgDgGAAgHQAAgIADgFQADgGAHgCICLg1IAAAWIiCAxQgBAAAAABQAAAAAAABQgBAAAAAAQAAABAAAAQAAABAAABQAAAAABABQAAAAAAAAQAAAAABAAICCAyIAAAWg");
		this.shape_1.setTransform(23.275,14.175);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.CompoundPath_0, new cjs.Rectangle(-0.5,-0.5,47.6,29.4), null);
	
	
	(lib.CompoundPath = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f("#3CB8EF").s().p("AgYCVIgIgoQgJgDgMgFIghAVIgjgiIAWgiQgHgOgCgIIgogIIAAgvIAogJQADgLAGgJIgWgiIAjgjIAhAWQANgGAJgDIAIgpIAvAAIAIApQAMAEAJAFIAigWIAjAjIgWAiQAFAKAEAKIAoAIIAAAvIgoAKQgFAOgEAHIAWAiIgjAiIgigVQgLAFgJADIgIAogAgQBdIAIAlIATAAIAIglQAUgFAQgLIAfAVIAPgOIgUgeQALgQAFgVIAlgHIAAgUIglgHQgFgWgLgPIAUgfIgOgPIgfAVQgSgMgTgEIgHgkIgUAAIgHAkQgTAFgSALIgfgVIgPAPIAVAfQgLARgEATIglAHIAAAUIAlAHQAFAVAKAPIgVAgIAPAOIAfgVQASANASADgAgpApQgRgRAAgZQAAgYARgSQASgSAYAAQAZAAASASQARASAAAYQAAAZgRARQgSASgZAAQgYAAgSgSgAgdgfQgMANAAASQAAARAMAOQANAMARAAQASAAANgNQANgNAAgRQAAgSgNgNQgNgMgSAAQgRAAgNAMg");
		this.shape.setTransform(14.925,14.95);
	
		this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.CompoundPath, new cjs.Rectangle(0,0,29.9,29.9), null);
	
	
	(lib.icon1 = function(mode,startPosition,loop,reversed) {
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
		this.shape.graphics.f().s("#3CB8EF").ss(2).p("AkoicIAAgdQAAgNAJgJQAJgJANAAIITAAQANAAAJAJQAJAJAAANIAAAdIAAFWQAAANgJAJQgJAJgNAAIoTAAQgNAAgJgJQgJgJAAgNIAAlWIJRAA");
		this.shape.setTransform(0.025,0.025);
	
		this.instance = new lib.CompoundPath_0();
		this.instance.setTransform(0.25,2.7,1,1,0,0,0,23.3,14.2);
		this.instance.alpha = 0.7383;
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance},{t:this.shape}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon1, new cjs.Rectangle(-30.6,-22.6,61.3,45.3), null);
	
	
	(lib.Group = function(mode,startPosition,loop,reversed) {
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
		this.instance = new lib.CompoundPath();
		this.instance.setTransform(42.2,15,1,1,0,0,0,14.9,15);
		this.instance.alpha = 0.4688;
	
		this.shape = new cjs.Shape();
		this.shape.graphics.f("#3CB8EF").s().p("AgjDaIgMg7QgPgEgQgJIgxAhIgzgzIAhgyQgIgQgEgOIg8gMIAAhIIA8gLQAEgPAIgQIghgyIAzgzIAyAiQANgIASgFIALg7IBHAAIAMA7QASAFANAIIAxgiIAzAzIghAyQAIAPAFAQIA6ALIAABIIg6AMQgFAPgIAQIAgAyIgzAzIgxgiQgQAJgPAEIgMA7gAgYCJIALA2IAdAAIAKg2QAdgFAYgRIAuAfIAVgWIgegtQAQgWAGggIA1gKIAAgdIg1gLQgGgfgQgXIAegtIgVgVIguAeQgYgRgdgFIgKg2IgdAAIgLA2QgdAFgZARIgtgeIgVAVIAeAtQgQAZgGAdIg2AKIAAAdIA2ALQAGAeAQAYIgeAtIAVAWIAtgfQAZARAdAFgAg+A/QgagaAAglQAAgkAagbQAagaAkAAQAlAAAaAaQAbAbgBAkQAAAlgaAaQgaAaglAAQgkAAgagagAgsgsQgSATgBAZQAAAaATATQATATAZAAQAbAAASgTQATgTgBgaQAAgZgSgSQgTgTgaAAQgZAAgTASg");
		this.shape.setTransform(21.75,48.175);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.Group, new cjs.Rectangle(0,0,57.2,70), null);
	
	
	(lib.icon3 = function(mode,startPosition,loop,reversed) {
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
		this.instance = new lib.Group();
		this.instance.setTransform(0.05,0.05,1,1,0,0,0,28.6,35);
		this.instance.alpha = 0.8516;
	
		this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));
	
		this._renderFirstFrame();
	
	}).prototype = getMCSymbolPrototype(lib.icon3, new cjs.Rectangle(-28.5,-34.9,57.1,69.9), null);
	
	
	// stage content:
	(lib.FreeOpenCloud_02 = function(mode,startPosition,loop,reversed) {
	if (loop == null) { loop = true; }
	if (reversed == null) { reversed = false; }
		var props = new Object();
		props.mode = mode;
		props.startPosition = startPosition;
		props.labels = {};
		props.loop = loop;
		props.reversed = reversed;
		cjs.MovieClip.apply(this,[props]);
	
		// icon4
		this.shape = new cjs.Shape();
		this.shape.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape.setTransform(2159.625,200.25);
	
		this.icon4 = new lib.icon4();
		this.icon4.name = "icon4";
		this.icon4.setTransform(2159.05,203.1);
	
		this.shape_1 = new cjs.Shape();
		this.shape_1.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_1.setTransform(2159.625,200.25);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon4},{t:this.shape}]}).to({state:[{t:this.icon4},{t:this.shape_1}]},36).wait(123));
	
		// line2
		this.shape_2 = new cjs.Shape();
		this.shape_2.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-1.6,2.7,7,2.7).p("AgLgIIAXAR");
		this.shape_2.setTransform(2198.15,235.45);
	
		this.shape_3 = new cjs.Shape();
		this.shape_3.graphics.f().ls(["#FFFFFF","#F6FDFE","#EAFAFC","#E3F9FB","#E1F8FB"],[0,0.098,0.294,0.545,1],-7.4,-1.5,1.2,-1.5).ss(1.3).p("AhFgzICMBn");
		this.shape_3.setTransform(2203.9,239.65);
	
		this.shape_4 = new cjs.Shape();
		this.shape_4.graphics.f().ls(["#FFFFFF","#F8FEFE","#EDFBFD","#E7FAFB","#E6F9FB"],[0,0.098,0.294,0.545,1],-13.1,-5.7,-4.5,-5.7).ss(1.5).p("AiBhdIEDC7");
		this.shape_4.setTransform(2209.675,243.85);
	
		this.shape_5 = new cjs.Shape();
		this.shape_5.graphics.f().ls(["#FFFFFF","#F9FEFE","#F0FBFD","#EBFBFC","#EAFAFC"],[0,0.098,0.294,0.545,1],-18.9,-9.9,-10.3,-9.9).ss(1.8).p("Ai8iIIF5EQ");
		this.shape_5.setTransform(2215.425,248.05);
	
		this.shape_6 = new cjs.Shape();
		this.shape_6.graphics.f().ls(["#FFFFFF","#FAFEFF","#F3FCFE","#EFFCFD","#EEFBFD"],[0,0.098,0.294,0.545,1],-24.6,-14.1,-16,-14.1).ss(2).p("Aj3iyIHvFl");
		this.shape_6.setTransform(2221.175,252.25);
	
		this.shape_7 = new cjs.Shape();
		this.shape_7.graphics.f().ls(["#FFFFFF","#FBFEFF","#F6FDFE","#F3FCFD","#F2FCFD"],[0,0.098,0.294,0.545,1],-30.4,-18.3,-21.8,-18.3).ss(2.3).p("AkyjdIJlG7");
		this.shape_7.setTransform(2226.925,256.425);
	
		this.shape_8 = new cjs.Shape();
		this.shape_8.graphics.f().ls(["#FFFFFF","#FDFFFF","#F9FEFE","#F7FDFE","#F7FDFE"],[0,0.098,0.294,0.545,1],-36.2,-22.5,-27.6,-22.5).ss(2.5).p("AltkHILbIP");
		this.shape_8.setTransform(2232.7,260.625);
	
		this.shape_9 = new cjs.Shape();
		this.shape_9.graphics.f().ls(["#FFFFFF","#FEFFFF","#FCFEFF","#FBFEFE","#FBFEFE"],[0,0.098,0.294,0.545,1],-41.9,-26.7,-33.3,-26.7).ss(2.8).p("AmokyINRJl");
		this.shape_9.setTransform(2238.45,264.825);
	
		this.shape_10 = new cjs.Shape();
		this.shape_10.graphics.f().s("#FFFFFF").ss(3).p("AnjlcIPHK5");
		this.shape_10.setTransform(2244.2,269.025);
	
		this.shape_11 = new cjs.Shape();
		this.shape_11.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-51.4,0,51.4,0).ss(10).p("AnjlcIPHK5");
		this.shape_11.setTransform(2244.2,269.025);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},27).wait(123));
	
		// icon5
		this.shape_12 = new cjs.Shape();
		this.shape_12.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_12.setTransform(2325.875,339.05);
	
		this.icon5 = new lib.icon5();
		this.icon5.name = "icon5";
		this.icon5.setTransform(2324.45,337.95);
	
		this.shape_13 = new cjs.Shape();
		this.shape_13.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_13.setTransform(2325.875,339.05);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon5},{t:this.shape_12}]}).to({state:[{t:this.icon5},{t:this.shape_13}]},36).wait(123));
	
		// line13
		this.shape_14 = new cjs.Shape();
		this.shape_14.graphics.f().s("#FFFFFF").p("AAAgIIABAR");
		this.shape_14.setTransform(2326.075,390.275);
	
		this.shape_15 = new cjs.Shape();
		this.shape_15.graphics.f().ls(["#FFFFFF","#FEFFFF","#FCFEFF","#FBFEFE","#FBFEFE"],[0,0.098,0.294,0.545,1],-1.4,54.5,12.2,54.5).ss(1.2).p("AgHhNIAPCb");
		this.shape_15.setTransform(2326.775,397.075);
	
		this.shape_16 = new cjs.Shape();
		this.shape_16.graphics.f().ls(["#FFFFFF","#FDFFFF","#FAFEFE","#F8FDFE","#F7FDFE"],[0,0.098,0.294,0.545,1],-2,47.7,11.6,47.7).ss(1.5).p("AgOiTIAdEn");
		this.shape_16.setTransform(2327.425,403.9);
	
		this.shape_17 = new cjs.Shape();
		this.shape_17.graphics.f().ls(["#FFFFFF","#FCFEFF","#F7FDFE","#F4FDFD","#F4FCFD"],[0,0.098,0.294,0.545,1],-2.7,40.9,10.9,40.9).ss(1.7).p("AgVjZIArGz");
		this.shape_17.setTransform(2328.125,410.7);
	
		this.shape_18 = new cjs.Shape();
		this.shape_18.graphics.f().ls(["#FFFFFF","#FBFEFF","#F4FCFE","#F1FCFD","#F0FBFD"],[0,0.098,0.294,0.545,1],-3.4,34.1,10.2,34.1).ss(1.9).p("AgckeIA4I9");
		this.shape_18.setTransform(2328.8,417.5);
	
		this.shape_19 = new cjs.Shape();
		this.shape_19.graphics.f().ls(["#FFFFFF","#F9FEFE","#F2FCFD","#EDFBFC","#ECFBFC"],[0,0.098,0.294,0.545,1],-4.1,27.3,9.5,27.3).ss(2.1).p("AgjlkIBHLJ");
		this.shape_19.setTransform(2329.475,424.3);
	
		this.shape_20 = new cjs.Shape();
		this.shape_20.graphics.f().ls(["#FFFFFF","#F8FEFE","#EFFBFD","#EAFAFC","#E8FAFC"],[0,0.098,0.294,0.545,1],-4.7,20.5,8.9,20.5).ss(2.4).p("AgqmqIBVNU");
		this.shape_20.setTransform(2330.15,431.1);
	
		this.shape_21 = new cjs.Shape();
		this.shape_21.graphics.f().ls(["#FFFFFF","#F7FDFE","#ECFAFD","#E6FAFB","#E5F9FB"],[0,0.098,0.294,0.545,1],-5.4,13.7,8.2,13.7).ss(2.6).p("AgxnvIBiPf");
		this.shape_21.setTransform(2330.85,437.9);
	
		this.shape_22 = new cjs.Shape();
		this.shape_22.graphics.f().ls(["#FFFFFF","#F6FDFE","#EAFAFC","#E3F9FB","#E1F8FB"],[0,0.098,0.294,0.545,1],-6.1,6.8,7.5,6.8).ss(2.8).p("Ag4o1IBxRr");
		this.shape_22.setTransform(2331.5,444.725);
	
		this.shape_23 = new cjs.Shape();
		this.shape_23.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-6.8,0,6.8,0).ss(3).p("Ag+p6IB+T1");
		this.shape_23.setTransform(2332.2,451.525);
	
		this.shape_24 = new cjs.Shape();
		this.shape_24.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-9.3,0,9.4,0).ss(10).p("Ag+p6IB+T1");
		this.shape_24.setTransform(2332.2,451.525);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_14}]},9).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_24}]},18).wait(123));
	
		// icon6
		this.shape_25 = new cjs.Shape();
		this.shape_25.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDLAACPCPQCPCPAADKg");
		this.shape_25.setTransform(2338.55,563.975);
	
		this.icon6 = new lib.icon6();
		this.icon6.name = "icon6";
		this.icon6.setTransform(2338.65,563.65);
	
		this.shape_26 = new cjs.Shape();
		this.shape_26.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDLAACPCPQCPCPAADKg");
		this.shape_26.setTransform(2338.55,563.975);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon6},{t:this.shape_25}]}).to({state:[{t:this.icon6},{t:this.shape_26}]},36).wait(123));
	
		// line12
		this.shape_27 = new cjs.Shape();
		this.shape_27.graphics.f().s("#FFFFFF").p("AAfAKIg9gT");
		this.shape_27.setTransform(2286.475,563.025);
	
		this.shape_28 = new cjs.Shape();
		this.shape_28.graphics.f().s("#FFFFFF").ss(1.3).p("Aivg3IFfBv");
		this.shape_28.setTransform(2272,558.4);
	
		this.shape_29 = new cjs.Shape();
		this.shape_29.graphics.f().s("#FFFFFF").ss(1.5).p("AlAhlIKBDL");
		this.shape_29.setTransform(2257.5,553.775);
	
		this.shape_30 = new cjs.Shape();
		this.shape_30.graphics.f().s("#FFFFFF").ss(1.8).p("AnRiUIOjEp");
		this.shape_30.setTransform(2243.025,549.15);
	
		this.shape_31 = new cjs.Shape();
		this.shape_31.graphics.f().s("#FFFFFF").ss(2).p("ApijCITEGF");
		this.shape_31.setTransform(2228.55,544.525);
	
		this.shape_32 = new cjs.Shape();
		this.shape_32.graphics.f().s("#FFFFFF").ss(2.3).p("ArzjwIXmHh");
		this.shape_32.setTransform(2214.05,539.9);
	
		this.shape_33 = new cjs.Shape();
		this.shape_33.graphics.f().s("#FFFFFF").ss(2.5).p("AuDkeIcHI9");
		this.shape_33.setTransform(2199.575,535.275);
	
		this.shape_34 = new cjs.Shape();
		this.shape_34.graphics.f().s("#FFFFFF").ss(2.8).p("AwUlNMAgpAKa");
		this.shape_34.setTransform(2185.075,530.65);
	
		this.shape_35 = new cjs.Shape();
		this.shape_35.graphics.f().s("#FFFFFF").ss(3).p("ASmF8MglLgL3");
		this.shape_35.setTransform(2170.6,526.025);
	
		this.shape_36 = new cjs.Shape();
		this.shape_36.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-122,0,122,0).ss(10).p("ASmF8MglLgL3");
		this.shape_36.setTransform(2170.6,526.025);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_27}]},18).to({state:[{t:this.shape_28}]},1).to({state:[{t:this.shape_29}]},1).to({state:[{t:this.shape_30}]},1).to({state:[{t:this.shape_31}]},1).to({state:[{t:this.shape_32}]},1).to({state:[{t:this.shape_33}]},1).to({state:[{t:this.shape_34}]},1).to({state:[{t:this.shape_35}]},1).to({state:[{t:this.shape_36}]},10).wait(123));
	
		// icon3
		this.shape_37 = new cjs.Shape();
		this.shape_37.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiQCPjKAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDKAACQCPQCPCPAADKg");
		this.shape_37.setTransform(2013.35,457.175);
	
		this.icon3 = new lib.icon3();
		this.icon3.name = "icon3";
		this.icon3.setTransform(2014,458.3);
	
		this.shape_38 = new cjs.Shape();
		this.shape_38.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiQCPjKAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDKAACQCPQCPCPAADKg");
		this.shape_38.setTransform(2013.35,457.175);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon3},{t:this.shape_37}]}).to({state:[{t:this.icon3},{t:this.shape_38}]},36).wait(123));
	
		// line11
		this.shape_39 = new cjs.Shape();
		this.shape_39.graphics.f().s("#FFFFFF").p("AgJAQIATgf");
		this.shape_39.setTransform(2029.725,408.15);
	
		this.shape_40 = new cjs.Shape();
		this.shape_40.graphics.f().s("#FFFFFF").ss(1.3).p("AhIB4ICRjv");
		this.shape_40.setTransform(2036.025,397.75);
	
		this.shape_41 = new cjs.Shape();
		this.shape_41.graphics.f().s("#FFFFFF").ss(1.5).p("AiHDgIEPm/");
		this.shape_41.setTransform(2042.35,387.325);
	
		this.shape_42 = new cjs.Shape();
		this.shape_42.graphics.f().s("#FFFFFF").ss(1.8).p("AjGFIIGNqP");
		this.shape_42.setTransform(2048.65,376.925);
	
		this.shape_43 = new cjs.Shape();
		this.shape_43.graphics.f().s("#FFFFFF").ss(2).p("AkFGxIILth");
		this.shape_43.setTransform(2054.95,366.5);
	
		this.shape_44 = new cjs.Shape();
		this.shape_44.graphics.f().s("#FFFFFF").ss(2.3).p("AlEIYIKJww");
		this.shape_44.setTransform(2061.25,356.1);
	
		this.shape_45 = new cjs.Shape();
		this.shape_45.graphics.f().s("#FFFFFF").ss(2.5).p("AmDKBIMH0B");
		this.shape_45.setTransform(2067.575,345.675);
	
		this.shape_46 = new cjs.Shape();
		this.shape_46.graphics.f().s("#FFFFFF").ss(2.8).p("AnCLpIOF3R");
		this.shape_46.setTransform(2073.875,335.275);
	
		this.shape_47 = new cjs.Shape();
		this.shape_47.graphics.f().s("#FFFFFF").ss(3).p("AoBNRIQD6h");
		this.shape_47.setTransform(2080.175,324.85);
	
		this.shape_48 = new cjs.Shape();
		this.shape_48.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-54.4,0,54.5,0).ss(10).p("AoBNRIQD6h");
		this.shape_48.setTransform(2080.175,324.85);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_39}]},26).to({state:[{t:this.shape_40}]},1).to({state:[{t:this.shape_41}]},1).to({state:[{t:this.shape_42}]},1).to({state:[{t:this.shape_43}]},1).to({state:[{t:this.shape_44}]},1).to({state:[{t:this.shape_45}]},1).to({state:[{t:this.shape_46}]},1).to({state:[{t:this.shape_47}]},1).to({state:[{t:this.shape_48}]},1).wait(124));
	
		// icon12
		this.shape_49 = new cjs.Shape();
		this.shape_49.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_49.setTransform(1387.875,238.55);
	
		this.icon12 = new lib.icon12();
		this.icon12.name = "icon12";
		this.icon12.setTransform(1387.85,236.15);
	
		this.shape_50 = new cjs.Shape();
		this.shape_50.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_50.setTransform(1387.875,238.55);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon12},{t:this.shape_49}]}).to({state:[{t:this.icon12},{t:this.shape_50}]},80).wait(79));
	
		// line7
		this.shape_51 = new cjs.Shape();
		this.shape_51.graphics.f().s("#FFFFFF").p("AgNAAIAbAB");
		this.shape_51.setTransform(1437.7,225.075);
	
		this.shape_52 = new cjs.Shape();
		this.shape_52.graphics.f().s("#FFFFFF").p("AjJgWIGSAt");
		this.shape_52.setTransform(1456.15,227.25);
	
		this.shape_53 = new cjs.Shape();
		this.shape_53.graphics.f().s("#FFFFFF").p("AmEgtIMJBb");
		this.shape_53.setTransform(1474.6,229.425);
	
		this.shape_54 = new cjs.Shape();
		this.shape_54.graphics.f().s("#FFFFFF").p("ApAhDISACH");
		this.shape_54.setTransform(1493.05,231.6);
	
		this.shape_55 = new cjs.Shape();
		this.shape_55.graphics.f().s("#FFFFFF").p("Ar7hZIX3Cz");
		this.shape_55.setTransform(1511.5,233.775);
	
		this.shape_56 = new cjs.Shape();
		this.shape_56.graphics.f().s("#FFFFFF").p("Au2hvIduDf");
		this.shape_56.setTransform(1529.95,235.95);
	
		this.shape_57 = new cjs.Shape();
		this.shape_57.graphics.f().s("#FFFFFF").p("AxyiFMAjlAEL");
		this.shape_57.setTransform(1548.4,238.125);
	
		this.shape_58 = new cjs.Shape();
		this.shape_58.graphics.f().s("#FFFFFF").p("A0tibMApcAE3");
		this.shape_58.setTransform(1566.85,240.3);
	
		this.shape_59 = new cjs.Shape();
		this.shape_59.graphics.f().s("#FFFFFF").p("A3pixMAvTAFj");
		this.shape_59.setTransform(1585.3,242.475);
	
		this.shape_60 = new cjs.Shape();
		this.shape_60.graphics.f().s("#FFFFFF").p("A6ljIMA1LAGQ");
		this.shape_60.setTransform(1603.75,244.65);
	
		this.shape_61 = new cjs.Shape();
		this.shape_61.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-175.5,0,175.5,0).ss(10).p("A6ojHMA1RAGQ");
		this.shape_61.setTransform(1604.1,244.65);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_51}]},36).to({state:[{t:this.shape_52}]},1).to({state:[{t:this.shape_53}]},1).to({state:[{t:this.shape_54}]},1).to({state:[{t:this.shape_55}]},1).to({state:[{t:this.shape_56}]},1).to({state:[{t:this.shape_57}]},1).to({state:[{t:this.shape_58}]},1).to({state:[{t:this.shape_59}]},1).to({state:[{t:this.shape_60}]},1).to({state:[{t:this.shape_61}]},35).wait(79));
	
		// icon1
		this.shape_62 = new cjs.Shape();
		this.shape_62.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_62.setTransform(1821.525,274.25);
	
		this.icon1 = new lib.icon1();
		this.icon1.name = "icon1";
		this.icon1.setTransform(1821.8,272.5);
	
		this.shape_63 = new cjs.Shape();
		this.shape_63.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_63.setTransform(1821.525,274.25);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon1},{t:this.shape_62}]}).to({state:[{t:this.icon1},{t:this.shape_63}]},80).wait(79));
	
		// line8
		this.shape_64 = new cjs.Shape();
		this.shape_64.graphics.f().s("#FFFFFF").p("AgFgKIALAV");
		this.shape_64.setTransform(1839.675,323.9);
	
		this.shape_65 = new cjs.Shape();
		this.shape_65.graphics.f().s("#FFFFFF").p("AhZioICzFR");
		this.shape_65.setTransform(1848.075,339.575);
	
		this.shape_66 = new cjs.Shape();
		this.shape_66.graphics.f().s("#FFFFFF").p("AislHIFaKP");
		this.shape_66.setTransform(1856.45,355.275);
	
		this.shape_67 = new cjs.Shape();
		this.shape_67.graphics.f().s("#FFFFFF").p("AkBnlIIDPL");
		this.shape_67.setTransform(1864.85,370.975);
	
		this.shape_68 = new cjs.Shape();
		this.shape_68.graphics.f().s("#FFFFFF").p("AlUqDIKqUH");
		this.shape_68.setTransform(1873.2,386.65);
	
		this.shape_69 = new cjs.Shape();
		this.shape_69.graphics.f().s("#FFFFFF").p("AmosiINSZF");
		this.shape_69.setTransform(1881.6,402.35);
	
		this.shape_70 = new cjs.Shape();
		this.shape_70.graphics.f().s("#FFFFFF").p("An8vAIP5eB");
		this.shape_70.setTransform(1889.975,418.025);
	
		this.shape_71 = new cjs.Shape();
		this.shape_71.graphics.f().s("#FFFFFF").p("ApQxeMAShAi9");
		this.shape_71.setTransform(1898.375,433.725);
	
		this.shape_72 = new cjs.Shape();
		this.shape_72.graphics.f().s("#FFFFFF").p("Aqkz8MAVJAn5");
		this.shape_72.setTransform(1906.75,449.4);
	
		this.shape_73 = new cjs.Shape();
		this.shape_73.graphics.f().s("#FFFFFF").p("Ar42bMAXxAs2");
		this.shape_73.setTransform(1915.15,465.1);
	
		this.shape_74 = new cjs.Shape();
		this.shape_74.graphics.f().s("#FFFFFF").p("AtM45MAaZAxz");
		this.shape_74.setTransform(1923.5,480.775);
	
		this.shape_75 = new cjs.Shape();
		this.shape_75.graphics.f().s("#FFFFFF").p("Aug7XMAdBA2v");
		this.shape_75.setTransform(1931.9,496.475);
	
		this.shape_76 = new cjs.Shape();
		this.shape_76.graphics.f().s("#FFFFFF").p("Av091MAfpA7r");
		this.shape_76.setTransform(1940.275,512.175);
	
		this.shape_77 = new cjs.Shape();
		this.shape_77.graphics.f().s("#FFFFFF").p("EgRIggTMAiRBAo");
		this.shape_77.setTransform(1948.675,527.85);
	
		this.shape_78 = new cjs.Shape();
		this.shape_78.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-124.5,0,127.8,0).ss(10).p("EgREggeMAiJBA9");
		this.shape_78.setTransform(1949.525,529.475);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_64}]},45).to({state:[{t:this.shape_65}]},1).to({state:[{t:this.shape_66}]},1).to({state:[{t:this.shape_67}]},1).to({state:[{t:this.shape_68}]},1).to({state:[{t:this.shape_69}]},1).to({state:[{t:this.shape_70}]},1).to({state:[{t:this.shape_71}]},1).to({state:[{t:this.shape_72}]},1).to({state:[{t:this.shape_73}]},1).to({state:[{t:this.shape_74}]},1).to({state:[{t:this.shape_75}]},1).to({state:[{t:this.shape_76}]},1).to({state:[{t:this.shape_77}]},1).to({state:[{t:this.shape_78}]},22).wait(79));
	
		// icon7
		this.shape_79 = new cjs.Shape();
		this.shape_79.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-49.9,0,50,0).ss(4).p("AHpAAQAADKiPCQQiPCPjLAAQjKAAiPiPQiQiQAAjKQAAjKCQiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_79.setTransform(2089.4,777.35);
	
		this.icon7 = new lib.icon7();
		this.icon7.name = "icon7";
		this.icon7.setTransform(2088.7,777.2);
	
		this.shape_80 = new cjs.Shape();
		this.shape_80.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-49.9,0,50,0).ss(11).p("AHpAAQAADKiPCQQiPCPjLAAQjKAAiPiPQiQiQAAjKQAAjKCQiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_80.setTransform(2094.1,777.35);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon7,p:{x:2088.7}},{t:this.shape_79}]}).to({state:[{t:this.icon7,p:{x:2089}},{t:this.shape_80}]},80).wait(79));
	
		// line9
		this.shape_81 = new cjs.Shape();
		this.shape_81.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-5.9,-0.4,3.2,-0.4).p("AAaAHIgzgN");
		this.shape_81.setTransform(2044.725,748.9);
	
		this.shape_82 = new cjs.Shape();
		this.shape_82.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-24,0,25.8,0).p("AjBg1IGDBr");
		this.shape_82.setTransform(2028.675,744.125);
	
		this.shape_83 = new cjs.Shape();
		this.shape_83.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-42,0.3,48.5,0.3).p("AlphlILTDL");
		this.shape_83.setTransform(2012.6,739.375);
	
		this.shape_84 = new cjs.Shape();
		this.shape_84.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-60,0.7,71.1,0.7).p("AoRiUIQjEp");
		this.shape_84.setTransform(1996.55,734.625);
	
		this.shape_85 = new cjs.Shape();
		this.shape_85.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-78.1,1.1,93.8,1.1).p("Aq5jDIVzGH");
		this.shape_85.setTransform(1980.45,729.85);
	
		this.shape_86 = new cjs.Shape();
		this.shape_86.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-96.1,1.4,116.4,1.4).p("AthjzIbDHn");
		this.shape_86.setTransform(1964.375,725.1);
	
		this.shape_87 = new cjs.Shape();
		this.shape_87.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-114.2,1.8,139,1.8).p("AwJkiMAgTAJF");
		this.shape_87.setTransform(1948.325,720.325);
	
		this.shape_88 = new cjs.Shape();
		this.shape_88.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-120.8,2.1,142.2,2.1).ss(10).p("AwpkfMAhTAI/");
		this.shape_88.setTransform(1950.075,719.975);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_81}]},58).to({state:[{t:this.shape_82}]},1).to({state:[{t:this.shape_83}]},1).to({state:[{t:this.shape_84}]},1).to({state:[{t:this.shape_85}]},1).to({state:[{t:this.shape_86}]},1).to({state:[{t:this.shape_87}]},1).to({state:[{t:this.shape_88}]},16).wait(79));
	
		// line5
		this.shape_89 = new cjs.Shape();
		this.shape_89.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-2.6,0,2.6,0).p("AAVANIgpgZ");
		this.shape_89.setTransform(1748.15,673.125);
	
		this.shape_90 = new cjs.Shape();
		this.shape_90.graphics.f().ls(["#FFFFFF","#F6FDFE","#EAFAFC","#E3F9FB","#E1F8FB"],[0,0.098,0.294,0.545,1],13.8,9.3,19,9.3).p("Ai4hpIFxDT");
		this.shape_90.setTransform(1731.725,663.8);
	
		this.shape_91 = new cjs.Shape();
		this.shape_91.graphics.f().ls(["#FFFFFF","#F7FDFE","#ECFAFD","#E6FAFB","#E5F9FB"],[0,0.098,0.294,0.545,1],30.2,18.6,35.4,18.6).p("AlcjGIK5GN");
		this.shape_91.setTransform(1715.325,654.475);
	
		this.shape_92 = new cjs.Shape();
		this.shape_92.graphics.f().ls(["#FFFFFF","#F8FEFE","#EFFBFD","#EAFAFC","#E8FAFC"],[0,0.098,0.294,0.545,1],46.7,28,51.9,28).p("AoBkkIQCJJ");
		this.shape_92.setTransform(1698.9,645.125);
	
		this.shape_93 = new cjs.Shape();
		this.shape_93.graphics.f().ls(["#FFFFFF","#F9FEFE","#F2FCFD","#EDFBFC","#ECFBFC"],[0,0.098,0.294,0.545,1],63.1,37.3,68.3,37.3).p("AqlmBIVLMD");
		this.shape_93.setTransform(1682.5,635.8);
	
		this.shape_94 = new cjs.Shape();
		this.shape_94.graphics.f().ls(["#FFFFFF","#FBFEFF","#F4FCFE","#F1FCFD","#F0FBFD"],[0,0.098,0.294,0.545,1],79.5,46.6,84.7,46.6).p("AtJneIaTO9");
		this.shape_94.setTransform(1666.075,626.475);
	
		this.shape_95 = new cjs.Shape();
		this.shape_95.graphics.f().ls(["#FFFFFF","#FCFEFF","#F7FDFE","#F4FDFD","#F4FCFD"],[0,0.098,0.294,0.545,1],95.9,56,101.1,56).p("Avto8IfbR5");
		this.shape_95.setTransform(1649.675,617.15);
	
		this.shape_96 = new cjs.Shape();
		this.shape_96.graphics.f().ls(["#FFFFFF","#FDFFFF","#FAFEFE","#F8FDFE","#F7FDFE"],[0,0.098,0.294,0.545,1],112.3,65.3,117.5,65.3).p("AyRqZMAkjAUz");
		this.shape_96.setTransform(1633.25,607.8);
	
		this.shape_97 = new cjs.Shape();
		this.shape_97.graphics.f().ls(["#FFFFFF","#FEFFFF","#FCFEFF","#FBFEFE","#FBFEFE"],[0,0.098,0.294,0.545,1],128.7,74.6,133.9,74.6).p("A01r2MAprAXt");
		this.shape_97.setTransform(1616.85,598.475);
	
		this.shape_98 = new cjs.Shape();
		this.shape_98.graphics.f().s("#FFFFFF").p("A3ZtUMAuzAap");
		this.shape_98.setTransform(1600.425,589.15);
	
		this.shape_99 = new cjs.Shape();
		this.shape_99.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-130.9,2,154.8,2).ss(10).p("A3ZtUMAuzAap");
		this.shape_99.setTransform(1600.425,589.15);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_89}]},64).to({state:[{t:this.shape_90}]},1).to({state:[{t:this.shape_91}]},1).to({state:[{t:this.shape_92}]},1).to({state:[{t:this.shape_93}]},1).to({state:[{t:this.shape_94}]},1).to({state:[{t:this.shape_95}]},1).to({state:[{t:this.shape_96}]},1).to({state:[{t:this.shape_97}]},1).to({state:[{t:this.shape_98}]},1).to({state:[{t:this.shape_99}]},7).wait(79));
	
		// icon9
		this.shape_100 = new cjs.Shape();
		this.shape_100.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjJCPiQQCPiPDKAAQDLAACPCPQCPCQAADJg");
		this.shape_100.setTransform(1403.175,491.475);
	
		this.icon9 = new lib.icon9();
		this.icon9.name = "icon9";
		this.icon9.setTransform(1402.3,489.05);
	
		this.shape_101 = new cjs.Shape();
		this.shape_101.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjJCPiQQCPiPDKAAQDLAACPCPQCPCQAADJg");
		this.shape_101.setTransform(1403.175,491.475);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon9},{t:this.shape_100}]}).to({state:[{t:this.icon9},{t:this.shape_101}]},80).wait(79));
	
		// line10
		this.shape_102 = new cjs.Shape();
		this.shape_102.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-1.4,-1.3,0.8,-1.3).p("AADAKIgFgT");
		this.shape_102.setTransform(1410.55,441.225);
	
		this.shape_103 = new cjs.Shape();
		this.shape_103.graphics.f().ls(["#FFFFFF","#F7FDFE","#EBFAFD","#E4F9FB","#E3F8FB"],[0,0.098,0.294,0.545,1],0.4,11.3,2.6,11.3).p("AgUiJIApET");
		this.shape_103.setTransform(1408.675,428.575);
	
		this.shape_104 = new cjs.Shape();
		this.shape_104.graphics.f().ls(["#FFFFFF","#F8FEFE","#EFFBFD","#EAFAFC","#E8FAFC"],[0,0.098,0.294,0.545,1],2.3,23.9,4.5,23.9).p("AgnkJIBPIT");
		this.shape_104.setTransform(1406.85,415.925);
	
		this.shape_105 = new cjs.Shape();
		this.shape_105.graphics.f().ls(["#FFFFFF","#FAFEFF","#F3FCFE","#EFFCFD","#EEFBFD"],[0,0.098,0.294,0.545,1],4.1,36.6,6.3,36.6).p("Ag6mJIB1MT");
		this.shape_105.setTransform(1404.975,403.275);
	
		this.shape_106 = new cjs.Shape();
		this.shape_106.graphics.f().ls(["#FFFFFF","#FCFEFF","#F7FDFE","#F4FDFD","#F4FCFD"],[0,0.098,0.294,0.545,1],6,49.3,8.2,49.3).p("AhNoJICbQT");
		this.shape_106.setTransform(1403.1,390.6);
	
		this.shape_107 = new cjs.Shape();
		this.shape_107.graphics.f().ls(["#FFFFFF","#FDFFFF","#FBFEFE","#FAFEFE","#F9FEFE"],[0,0.098,0.294,0.545,1],7.8,61.9,10,61.9).p("AhfqJIC/UT");
		this.shape_107.setTransform(1401.275,377.95);
	
		this.shape_108 = new cjs.Shape();
		this.shape_108.graphics.f().s("#FFFFFF").p("AhysJIDlYT");
		this.shape_108.setTransform(1399.4,365.3);
	
		this.shape_109 = new cjs.Shape();
		this.shape_109.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-24.7,-0.8,24,-0.8).ss(10).p("AhtsVIDbYs");
		this.shape_109.setTransform(1399.25,365.85);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_102}]},73).to({state:[{t:this.shape_103}]},1).to({state:[{t:this.shape_104}]},1).to({state:[{t:this.shape_105}]},1).to({state:[{t:this.shape_106}]},1).to({state:[{t:this.shape_107}]},1).to({state:[{t:this.shape_108}]},1).to({state:[{t:this.shape_109}]},1).wait(79));
	
		// icon8
		this.shape_110 = new cjs.Shape();
		this.shape_110.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_110.setTransform(1799.175,674.4);
	
		this.icon8 = new lib.icon8();
		this.icon8.name = "icon8";
		this.icon8.setTransform(1799.8,675.6);
	
		this.shape_111 = new cjs.Shape();
		this.shape_111.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCPjLAAQjKAAiPiPQiPiPAAjLQAAjKCPiPQCPiQDKAAQDLAACPCQQCPCPAADKg");
		this.shape_111.setTransform(1799.175,674.4);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon8},{t:this.shape_110}]}).to({state:[{t:this.icon8},{t:this.shape_111}]},80).wait(79));
	
		// icon11
		this.shape_112 = new cjs.Shape();
		this.shape_112.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHqAAQAADLiQCPQiPCQjLAAQjKAAiPiQQiQiPAAjLQAAjKCQiPQCPiQDKAAQDLAACPCQQCQCPAADKg");
		this.shape_112.setTransform(1604.5,366.1);
	
		this.icon11 = new lib.icon11();
		this.icon11.name = "icon11";
		this.icon11.setTransform(1608.45,367.25,1,1,0,0,0,1.2,-0.8);
	
		this.shape_113 = new cjs.Shape();
		this.shape_113.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHqAAQAADLiQCPQiPCQjLAAQjKAAiPiQQiQiPAAjLQAAjKCQiPQCPiQDKAAQDLAACPCQQCQCPAADKg");
		this.shape_113.setTransform(1604.5,366.1);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon11},{t:this.shape_112}]}).to({state:[{t:this.icon11},{t:this.shape_113}]},107).wait(52));
	
		// line4
		this.shape_114 = new cjs.Shape();
		this.shape_114.graphics.f().s("#FFFFFF").p("AAWAjIgrhF");
		this.shape_114.setTransform(1642.475,404.625);
	
		this.shape_115 = new cjs.Shape();
		this.shape_115.graphics.f().s("#FFFFFF").p("AhriqIDXFV");
		this.shape_115.setTransform(1651.025,418.2);
	
		this.shape_116 = new cjs.Shape();
		this.shape_116.graphics.f().s("#FFFFFF").p("AjAkyIGBJl");
		this.shape_116.setTransform(1659.575,431.775);
	
		this.shape_117 = new cjs.Shape();
		this.shape_117.graphics.f().s("#FFFFFF").p("AkWm6IItN1");
		this.shape_117.setTransform(1668.125,445.35);
	
		this.shape_118 = new cjs.Shape();
		this.shape_118.graphics.f().s("#FFFFFF").p("AlrpBILXSD");
		this.shape_118.setTransform(1676.675,458.925);
	
		this.shape_119 = new cjs.Shape();
		this.shape_119.graphics.f().s("#FFFFFF").p("AnBrJIODWT");
		this.shape_119.setTransform(1685.2,472.5);
	
		this.shape_120 = new cjs.Shape();
		this.shape_120.graphics.f().s("#FFFFFF").p("AoWtRIQtaj");
		this.shape_120.setTransform(1693.75,486.075);
	
		this.shape_121 = new cjs.Shape();
		this.shape_121.graphics.f().s("#FFFFFF").p("AprvZITXez");
		this.shape_121.setTransform(1702.3,499.65);
	
		this.shape_122 = new cjs.Shape();
		this.shape_122.graphics.f().s("#FFFFFF").p("ALCRhMgWDgjB");
		this.shape_122.setTransform(1710.85,513.225);
	
		this.shape_123 = new cjs.Shape();
		this.shape_123.graphics.f().s("#FFFFFF").ss(10).p("ALCRhMgWDgjB");
		this.shape_123.setTransform(1710.85,513.225);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_114}]},80).to({state:[{t:this.shape_115}]},1).to({state:[{t:this.shape_116}]},1).to({state:[{t:this.shape_117}]},1).to({state:[{t:this.shape_118}]},1).to({state:[{t:this.shape_119}]},1).to({state:[{t:this.shape_120}]},1).to({state:[{t:this.shape_121}]},1).to({state:[{t:this.shape_122}]},1).to({state:[{t:this.shape_123}]},19).wait(52));
	
		// line3
		this.shape_124 = new cjs.Shape();
		this.shape_124.graphics.f().s("#FFFFFF").p("AgQAOIAhgb");
		this.shape_124.setTransform(1763.575,713.825);
	
		this.shape_125 = new cjs.Shape();
		this.shape_125.graphics.f().s("#FFFFFF").p("AhXBIICviP");
		this.shape_125.setTransform(1756.45,719.625);
	
		this.shape_126 = new cjs.Shape();
		this.shape_126.graphics.f().s("#FFFFFF").p("AieCBIE9kC");
		this.shape_126.setTransform(1749.35,725.4);
	
		this.shape_127 = new cjs.Shape();
		this.shape_127.graphics.f().s("#FFFFFF").p("AjlC8IHLl3");
		this.shape_127.setTransform(1742.225,731.2);
	
		this.shape_128 = new cjs.Shape();
		this.shape_128.graphics.f().s("#FFFFFF").p("AksD1IJZnp");
		this.shape_128.setTransform(1735.125,736.975);
	
		this.shape_129 = new cjs.Shape();
		this.shape_129.graphics.f().s("#FFFFFF").p("Al0EvILppd");
		this.shape_129.setTransform(1728,742.775);
	
		this.shape_130 = new cjs.Shape();
		this.shape_130.graphics.f().s("#FFFFFF").ss(10).p("Al0EvILppd");
		this.shape_130.setTransform(1728,742.775);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_124}]},88).to({state:[{t:this.shape_125}]},1).to({state:[{t:this.shape_126}]},1).to({state:[{t:this.shape_127}]},1).to({state:[{t:this.shape_128}]},1).to({state:[{t:this.shape_129}]},1).to({state:[{t:this.shape_130}]},14).wait(52));
	
		// icon2
		this.shape_131 = new cjs.Shape();
		this.shape_131.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHqAAQAADLiQCPQiPCPjLAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDLAACPCPQCQCPAADKg");
		this.shape_131.setTransform(1641.8,773.125);
	
		this.icon2 = new lib.icon2();
		this.icon2.name = "icon2";
		this.icon2.setTransform(1643.1,770.15);
	
		this.shape_132 = new cjs.Shape();
		this.shape_132.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHqAAQAADLiQCPQiPCPjLAAQjKAAiPiPQiQiPAAjLQAAjKCQiPQCPiPDKAAQDLAACPCPQCQCPAADKg");
		this.shape_132.setTransform(1641.8,773.125);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon2},{t:this.shape_131}]}).to({state:[{t:this.icon2},{t:this.shape_132}]},107).wait(52));
	
		// line6
		this.shape_133 = new cjs.Shape();
		this.shape_133.graphics.f().s("#FFFFFF").p("AgeAAIA9AA");
		this.shape_133.setTransform(1589.75,768);
	
		this.shape_134 = new cjs.Shape();
		this.shape_134.graphics.f().s("#FFFFFF").p("AidAAIE7AA");
		this.shape_134.setTransform(1577.075,768);
	
		this.shape_135 = new cjs.Shape();
		this.shape_135.graphics.f().s("#FFFFFF").p("AkbAAII3AA");
		this.shape_135.setTransform(1564.425,768);
	
		this.shape_136 = new cjs.Shape();
		this.shape_136.graphics.f().s("#FFFFFF").p("AmaAAIM1AA");
		this.shape_136.setTransform(1551.75,768);
	
		this.shape_137 = new cjs.Shape();
		this.shape_137.graphics.f().s("#FFFFFF").p("AoZAAIQzAA");
		this.shape_137.setTransform(1539.1,768);
	
		this.shape_138 = new cjs.Shape();
		this.shape_138.graphics.f().s("#FFFFFF").p("AqXAAIUvAA");
		this.shape_138.setTransform(1526.425,768);
	
		this.shape_139 = new cjs.Shape();
		this.shape_139.graphics.f().s("#FFFFFF").ss(10).p("AqXAAIUvAA");
		this.shape_139.setTransform(1526.425,768);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_133}]},93).to({state:[{t:this.shape_134}]},1).to({state:[{t:this.shape_135}]},1).to({state:[{t:this.shape_136}]},1).to({state:[{t:this.shape_137}]},1).to({state:[{t:this.shape_138}]},1).to({state:[{t:this.shape_139}]},9).wait(52));
	
		// icon10
		this.shape_140 = new cjs.Shape();
		this.shape_140.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(4).p("AHpAAQAADLiPCPQiPCQjLAAQjKAAiPiQQiPiPAAjLQAAjKCPiPQCPiPDKAAQDLAACPCPQCPCPAADKg");
		this.shape_140.setTransform(1411.075,768);
	
		this.icon10 = new lib.icon10();
		this.icon10.name = "icon10";
		this.icon10.setTransform(1412.75,766.25);
	
		this.shape_141 = new cjs.Shape();
		this.shape_141.graphics.f().ls(["#FFFFFF","#F5FDFE","#E7F9FC","#DFF8FA","#DDF7FA"],[0,0.098,0.294,0.545,1],-50.9,0,51,0).ss(11).p("AHpAAQAADLiPCPQiPCQjLAAQjKAAiPiQQiPiPAAjLQAAjKCPiPQCPiPDKAAQDLAACPCPQCPCPAADKg");
		this.shape_141.setTransform(1411.075,768);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.icon10},{t:this.shape_140}]}).to({state:[{t:this.icon10},{t:this.shape_141}]},107).wait(52));
	
		// line1
		this.shape_142 = new cjs.Shape();
		this.shape_142.graphics.f().s("#FFFFFF").p("AgYA8IAxh4");
		this.shape_142.setTransform(1431.8,716.35);
	
		this.shape_143 = new cjs.Shape();
		this.shape_143.graphics.f().s("#FFFFFF").p("AhoEDIDRoF");
		this.shape_143.setTransform(1439.875,696.5);
	
		this.shape_144 = new cjs.Shape();
		this.shape_144.graphics.f().s("#FFFFFF").p("Ai5HKIFzuT");
		this.shape_144.setTransform(1447.95,676.65);
	
		this.shape_145 = new cjs.Shape();
		this.shape_145.graphics.f().s("#FFFFFF").p("AkKKQIIV0f");
		this.shape_145.setTransform(1456.025,656.8);
	
		this.shape_146 = new cjs.Shape();
		this.shape_146.graphics.f().s("#FFFFFF").p("AlbNWIK36s");
		this.shape_146.setTransform(1464.1,636.95);
	
		this.shape_147 = new cjs.Shape();
		this.shape_147.graphics.f().s("#FFFFFF").p("AmrQdMANXgg5");
		this.shape_147.setTransform(1472.175,617.1);
	
		this.shape_148 = new cjs.Shape();
		this.shape_148.graphics.f().s("#FFFFFF").p("An8TjMAP5gnF");
		this.shape_148.setTransform(1480.25,597.25);
	
		this.shape_149 = new cjs.Shape();
		this.shape_149.graphics.f().s("#FFFFFF").p("ApNWqMASbgtT");
		this.shape_149.setTransform(1488.325,577.4);
	
		this.shape_150 = new cjs.Shape();
		this.shape_150.graphics.f().s("#FFFFFF").p("AqeZxMAU8gzh");
		this.shape_150.setTransform(1496.4,557.55);
	
		this.shape_151 = new cjs.Shape();
		this.shape_151.graphics.f().s("#FFFFFF").ss(10).p("AqeZxMAU8gzh");
		this.shape_151.setTransform(1496.4,557.55);
	
		this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shape_142}]},98).to({state:[{t:this.shape_143}]},1).to({state:[{t:this.shape_144}]},1).to({state:[{t:this.shape_145}]},1).to({state:[{t:this.shape_146}]},1).to({state:[{t:this.shape_147}]},1).to({state:[{t:this.shape_148}]},1).to({state:[{t:this.shape_149}]},1).to({state:[{t:this.shape_150}]},1).to({state:[{t:this.shape_151}]},1).wait(52));
	
		// gradient
		this.instance = new lib.Tween2("synched",0);
		this.instance.setTransform(1330,500,1,1.25);
		this.instance.alpha = 0.1211;
		this.instance._off = true;
	
		this.timeline.addTween(cjs.Tween.get(this.instance).wait(102).to({_off:false},0).to({alpha:1},19).to({alpha:0.5313},18).to({_off:true},19).wait(1));
	
		// bg
		this.shape_152 = new cjs.Shape();
		this.shape_152.graphics.f("#31394D").s().p("EjPzA+gMAAAh8/MGfnAAAMAAAB8/g");
		this.shape_152.setTransform(1330,500,1,1.25);
	
		this.timeline.addTween(cjs.Tween.get(this.shape_152).wait(159));
	
		this._renderFirstFrame();
	
	}).prototype = p = new lib.AnMovieClip();
	p.nominalBounds = new cjs.Rectangle(1330,500,1330,500);
	// library properties:
	lib.properties = {
		id: '9350E8E32CF4DC4BB343EB1DF619EF11',
		width: 2660,
		height: 1000,
		fps: 24,
		color: "#FFFFFF",
		opacity: 1.00,
		manifest: [],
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
	an.compositions['9350E8E32CF4DC4BB343EB1DF619EF11'] = {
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