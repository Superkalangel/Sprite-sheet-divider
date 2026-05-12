(function() {
    // ============ BURBUJAS ============
    (function(){var c=document.getElementById('bubbles');for(var i=0;i<25;i++){var b=document.createElement('div');b.className='bubble';var s=Math.random()*50+20;b.style.width=s+'px';b.style.height=s+'px';b.style.left=Math.random()*100+'%';b.style.animationDuration=(Math.random()*10+8)+'s';b.style.animationDelay=(Math.random()*10)+'s';c.appendChild(b);}})();

    // ============ TRADUCCIONES ============
    var traducciones = {
        es:{title:'✂️ Divisor de Sprites',subtitle:'Flood Fill · Ajuste manual · Auto-detecta (Ancho Alto)',secUpload:'📤 1. Subir imagen',dropText:'🖼️ Toca o arrastra aquí',dropHint:'PNG · JPG · WebP',secConfig:'⚙️ 2. Ajustes',lblPadding:'Padding',lblMinSize:'Tamaño mín',lblAlpha:'Alpha',detectBtn:'🔍 Detectar sprites',lblSprites:'Sprites',lblThumbs:'🖼️ Miniaturas (toca para editar)',selectAll:'Todos',deselectAll:'Ninguno',secExport:'💾 3. Exportar',lblFileName:'Nombre',lblFormat:'Formato',lblPath:'Ruta',exportBtn:'📦 Exportar seleccionados',saveConfig:'💾 Guardar configuración',loadConfig:'📂 Importar configuración',animBtn:'▶️ Reproducir animación',logReady:'✅ Listo. Sube tu hoja de sprites.',logImage:'Imagen',logDetectado:'📐 Tamaño detectado',logSprites:'sprites',visorToggle:'❌ Quitar',visorClose:'✕ Cerrar',noSprites:'Sin sprites',noSel:'Ninguno seleccionado',noSpritesWarn:'No hay sprites',frames:'frames',exportado:'exportados',bloqueado:'🚫 Sprite bloqueado',desbloqueado:'✅ Sprite desbloqueado',aplicado:'📐 Aplicado a',configGuardada:'💾 Config guardada',configImportada:'📂 Config importada',errorConfig:'Error al leer configuración',creados:'creados',carpeta:'📁 Carpeta'},
        en:{title:'✂️ Sprite Splitter',subtitle:'Flood Fill · Manual · Auto-detect (Width Height)',secUpload:'📤 1. Upload image',dropText:'🖼️ Tap or drag here',dropHint:'PNG · JPG · WebP',secConfig:'⚙️ 2. Settings',lblPadding:'Padding',lblMinSize:'Min size',lblAlpha:'Alpha',detectBtn:'🔍 Detect sprites',lblSprites:'Sprites',lblThumbs:'🖼️ Thumbnails (tap to edit)',selectAll:'All',deselectAll:'None',secExport:'💾 3. Export',lblFileName:'Name',lblFormat:'Format',lblPath:'Path',exportBtn:'📦 Export selected',saveConfig:'💾 Save config',loadConfig:'📂 Import config',animBtn:'▶️ Play animation',logReady:'✅ Ready. Upload your sprite sheet.',logImage:'Image',logDetectado:'📐 Size detected',logSprites:'sprites',visorToggle:'❌ Remove',visorClose:'✕ Close',noSprites:'No sprites',noSel:'None selected',noSpritesWarn:'No sprites',frames:'frames',exportado:'exported',bloqueado:'🚫 Sprite blocked',desbloqueado:'✅ Sprite unblocked',aplicado:'📐 Applied to',configGuardada:'💾 Config saved',configImportada:'📂 Config imported',errorConfig:'Error reading config',creados:'created',carpeta:'📁 Folder'},
        pt:{title:'✂️ Divisor de Sprites',subtitle:'Flood Fill · Manual · Auto-detecção (Largura Altura)',secUpload:'📤 1. Enviar imagem',dropText:'🖼️ Toque ou arraste aqui',dropHint:'PNG · JPG · WebP',secConfig:'⚙️ 2. Configurações',lblPadding:'Padding',lblMinSize:'Tam mín',lblAlpha:'Alpha',detectBtn:'🔍 Detectar sprites',lblSprites:'Sprites',lblThumbs:'🖼️ Miniaturas (toque para editar)',selectAll:'Todos',deselectAll:'Nenhum',secExport:'💾 3. Exportar',lblFileName:'Nome',lblFormat:'Formato',lblPath:'Caminho',exportBtn:'📦 Exportar selecionados',saveConfig:'💾 Salvar config',loadConfig:'📂 Importar config',animBtn:'▶️ Ver animação',logReady:'✅ Pronto. Envie sua folha de sprites.',logImage:'Imagem',logDetectado:'📐 Tamanho detectado',logSprites:'sprites',visorToggle:'❌ Remover',visorClose:'✕ Fechar',noSprites:'Sem sprites',noSel:'Nenhum selecionado',noSpritesWarn:'Sem sprites',frames:'frames',exportado:'exportados',bloqueado:'🚫 Sprite bloqueado',desbloqueado:'✅ Sprite desbloqueado',aplicado:'📐 Aplicado a',configGuardada:'💾 Config salva',configImportada:'📂 Config importada',errorConfig:'Erro ao ler configuração',creados:'criados',carpeta:'📁 Pasta'}
    };
    var currentLang='es',t=traducciones[currentLang];

    function traducir(lang){
        currentLang=lang;t=traducciones[lang];
        document.getElementById('appTitle').textContent=t.title;
        document.getElementById('appSubtitle').textContent=t.subtitle;
        document.getElementById('secUpload').textContent=t.secUpload;
        document.getElementById('dropText').textContent=t.dropText;
        document.getElementById('dropHint').textContent=t.dropHint;
        document.getElementById('secConfig').textContent=t.secConfig;
        document.getElementById('lblPadding').textContent=t.lblPadding+':';
        document.getElementById('lblMinSize').textContent=t.lblMinSize+':';
        document.getElementById('lblAlpha').textContent=t.lblAlpha+':';
        document.getElementById('detectBtn').textContent=t.detectBtn;
        document.getElementById('lblSprites').textContent=t.lblSprites+':';
        document.getElementById('lblThumbs').textContent=t.lblThumbs;
        document.getElementById('selectAllBtn').textContent='✅ '+t.selectAll;
        document.getElementById('deselectAllBtn').textContent='❌ '+t.deselectAll;
        document.getElementById('secExport').textContent=t.secExport;
        document.getElementById('lblFileName').textContent=t.lblFileName+':';
        document.getElementById('exportBtn').textContent=t.exportBtn;
        document.getElementById('saveConfigBtn').textContent=t.saveConfig;
        document.getElementById('loadConfigBtn').textContent=t.loadConfig;
        document.getElementById('animBtn').textContent=t.animBtn;
        document.querySelectorAll('.header-btn.lang').forEach(function(b){b.classList.toggle('active',b.dataset.lang===lang);});
    }

    document.querySelectorAll('.header-btn.lang').forEach(function(b){b.onclick=function(){traducir(this.dataset.lang);};});

    // ============ VARIABLES ============
    var logEl=document.getElementById('log');
    function log(m,tp){var c=tp==='err'?' style="color:#f66"':(tp==='warn'?' style="color:#ff6"':'');logEl.innerHTML='<span'+c+'>» '+m+'</span><br>'+logEl.innerHTML;}
    function getDPR(){return window.devicePixelRatio||1;}

    var sprite=null,frames=[],seleccionados={},noAplicar={},scale=1,currentFileName='',currentFileFullName='';
    var preCan=document.getElementById('previewCanvas'),pctx=preCan.getContext('2d');
    var miniGrid=document.getElementById('miniGrid'),totalSpan=document.getElementById('totalFrames'),infoExtra=document.getElementById('infoExtra');
    var exportBtn=document.getElementById('exportBtn'),exportStatus=document.getElementById('exportStatus'),fileNameInput=document.getElementById('fileNameInput');
    var selectedCount=document.getElementById('selectedCount');
    var visorOverlay=document.getElementById('visorOverlay'),visorCanvas=document.getElementById('visorCanvas');
    var visorInfo=document.getElementById('visorInfo'),visorCoords=document.getElementById('visorCoords');
    var visorPrev=document.getElementById('visorPrev'),visorNext=document.getElementById('visorNext');
    var visorClose=document.getElementById('visorClose'),visorToggle=document.getElementById('visorToggle');
    var visorIdx=0,visorW=document.getElementById('visorW'),visorH=document.getElementById('visorH');

    // ============ LIMPIAR NOMBRE ============
    function limpiarNombre(nombre) {
        var sinExt = nombre.replace(/\.(png|jpg|webp|jpeg)$/i, '');
        var limpio = sinExt.replace(/\((\d+)[\s_x](\d+)\)$/, '').trim();
        limpio = limpio.replace(/[\s_]+/g, '_');
        limpio = limpio.replace(/[^a-zA-Z0-9_]/g, '');
        return limpio || 'sprites';
    }

    // ============ FLOOD FILL ============
    function floodFillDetect(){
        if(!sprite)return[];
        var pad=parseInt(document.getElementById('padding').value)||1,minSz=parseInt(document.getElementById('minSize').value)||4,alpha=parseInt(document.getElementById('alphaThreshold').value)||10;
        var tc=document.createElement('canvas');tc.width=sprite.width;tc.height=sprite.height;var tctx=tc.getContext('2d');tctx.drawImage(sprite,0,0);
        var idata=tctx.getImageData(0,0,sprite.width,sprite.height),pix=idata.data,w=sprite.width,h=sprite.height;
        var vis=new Uint8Array(w*h),res=[];
        function et(i){return pix[i*4+3]<alpha;}
        function idx(x,y){return y*w+x;}
        function ff(sx,sy){var q=[[sx,sy]],c=0;vis[idx(sx,sy)]=1;var mx=sx,Mx=sx,my=sy,My=sy;
            while(c<q.length){var p=q[c++],cx=p[0],cy=p[1];if(cx<mx)mx=cx;if(cx>Mx)Mx=cx;if(cy<my)my=cy;if(cy>My)My=cy;
                var v=[[cx-1,cy],[cx+1,cy],[cx,cy-1],[cx,cy+1],[cx-1,cy-1],[cx+1,cy-1],[cx-1,cy+1],[cx+1,cy+1]];
                for(var n=0;n<8;n++){var nx=v[n][0],ny=v[n][1];if(nx>=0&&nx<w&&ny>=0&&ny<h){var id=idx(nx,ny);if(!vis[id]&&!et(id)){vis[id]=1;q.push([nx,ny]);}}}
            }return{minX:mx,minY:my,maxX:Mx,maxY:My};}
        for(var y=0;y<h;y++){for(var x=0;x<w;x++){var id=idx(x,y);if(!vis[id]&&!et(id)){var b=ff(x,y),bw=b.maxX-b.minX+1,bh=b.maxY-b.minY+1;if(bw>=minSz&&bh>=minSz)res.push({x:Math.max(0,b.minX-pad),y:Math.max(0,b.minY-pad),w:Math.min(w-Math.max(0,b.minX-pad),bw+pad*2),h:Math.min(h-Math.max(0,b.minY-pad),bh+pad*2),vacio:false});}}}
        if(res.length>0){var tolFila=30;res.sort(function(a,b){var diffY=a.y-b.y;if(Math.abs(diffY)>tolFila)return diffY;return a.x-b.x;});}
        return res;
    }

    function detectarSprites(){
        if(!sprite)return;
        var st=performance.now();frames=floodFillDetect();seleccionados={};noAplicar={};
        for(var i=0;i<frames.length;i++){seleccionados[i]=true;noAplicar[i]=false;}
        var en=performance.now();totalSpan.textContent=frames.length;infoExtra.textContent='· '+Math.round(en-st)+'ms';
        actualizarContador();resizePreview();mostrarMiniaturas();log(frames.length+' '+t.logSprites+' en '+Math.round(en-st)+'ms');
    }

    function actualizarContador(){var c=0;for(var k in seleccionados){if(seleccionados[k])c++;}selectedCount.textContent=c;}

    function resizePreview(){
        if(!sprite)return;
        var mw=Math.min(680,window.innerWidth-40);scale=Math.min(mw/sprite.width,0.95);
        var cw=Math.floor(sprite.width*scale),ch=Math.floor(sprite.height*scale),dpr=getDPR();
        preCan.style.width=cw+'px';preCan.style.height=ch+'px';preCan.width=cw*dpr;preCan.height=ch*dpr;
        pctx.setTransform(1,0,0,1,0,0);pctx.scale(dpr,dpr);pctx.imageSmoothingEnabled=false;dibujarPreview();
    }
    function dibujarPreview(){
        var sc=scale,cw=Math.floor(sprite.width*sc),ch=Math.floor(sprite.height*sc);
        pctx.clearRect(0,0,cw,ch);pctx.drawImage(sprite,0,0,cw,ch);
        frames.forEach(function(f,i){if(f.vacio)return;var rx=Math.floor(f.x*sc),ry=Math.floor(f.y*sc),rw=Math.floor(f.w*sc),rh=Math.floor(f.h*sc),sel=seleccionados[i]!==false;pctx.fillStyle=sel?'rgba(107,203,119,0.15)':'rgba(255,107,107,0.15)';pctx.strokeStyle=sel?'#6bcb77':'#ff6b6b';pctx.fillRect(rx,ry,rw,rh);pctx.lineWidth=1.5/getDPR();pctx.strokeRect(rx,ry,rw,rh);if(frames.length<=80){pctx.fillStyle='#fff';pctx.font='bold 8px monospace';pctx.fillText(''+(i+1),rx+2,ry+9);}});
    }

    function toggleSeleccion(idx){seleccionados[idx]=!seleccionados[idx];actualizarContador();resizePreview();var it=document.querySelector('.mini-item[data-idx="'+idx+'"]');if(it)it.classList.toggle('selected',seleccionados[idx]);}

    function mostrarMiniaturas(){
        if(!sprite||frames.length===0){miniGrid.innerHTML='<span style="color:#444;">'+t.noSprites+'</span>';return;}
        var max=Math.min(frames.length,50),html='';
        for(var i=0;i<max;i++){var f=frames[i];if(f.vacio)continue;var esc=Math.min(48/Math.max(f.w,f.h),1);html+='<div class="mini-item'+(seleccionados[i]!==false?' selected':'')+'" data-idx="'+i+'"><canvas width="'+Math.ceil(f.w*esc)+'" height="'+Math.ceil(f.h*esc)+'"></canvas><div class="tag">'+(i+1)+(noAplicar[i]?' 🔒':'')+'</div><div class="coords">📍'+f.x+','+f.y+'</div><div class="check">✓</div></div>';}
        miniGrid.innerHTML=html;
        setTimeout(function(){document.querySelectorAll('.mini-item canvas').forEach(function(c){var idx=parseInt(c.parentElement.dataset.idx);if(idx>=frames.length)return;var f=frames[idx],mctx=c.getContext('2d'),esc2=Math.min(48/Math.max(f.w,f.h),1);c.width=Math.ceil(f.w*esc2);c.height=Math.ceil(f.h*esc2);mctx.drawImage(sprite,f.x,f.y,f.w,f.h,0,0,c.width,c.height);});document.querySelectorAll('.mini-item').forEach(function(it){it.onclick=function(){abrirVisor(parseInt(this.dataset.idx));};});},20);
    }

    function abrirVisor(idx){if(idx>=frames.length)return;visorIdx=idx;mostrarEnVisor();visorOverlay.classList.add('active');visorPrev.disabled=(visorIdx===0);visorNext.disabled=(visorIdx===frames.length-1);visorToggle.textContent=t.visorToggle;}
    
    function mostrarEnVisor(){
        var f=frames[visorIdx];var mw=window.innerWidth*0.85,mh=window.innerHeight*0.3,sc=Math.min(mw/f.w,mh/f.h,6);
        visorCanvas.width=Math.floor(f.w*sc);visorCanvas.height=Math.floor(f.h*sc);
        visorCanvas.style.width=visorCanvas.width+'px';visorCanvas.style.height=visorCanvas.height+'px';
        var vctx=visorCanvas.getContext('2d');vctx.imageSmoothingEnabled=false;
        vctx.clearRect(0,0,visorCanvas.width,visorCanvas.height);
        var gs=Math.max(4,Math.floor(8*sc));
        for(var gy=0;gy<visorCanvas.height;gy+=gs){for(var gx=0;gx<visorCanvas.width;gx+=gs){vctx.fillStyle=(Math.floor(gx/gs)+Math.floor(gy/gs))%2===0?'#333':'#555';vctx.fillRect(gx,gy,gs,gs);}}
        vctx.drawImage(sprite,f.x,f.y,f.w,f.h,0,0,visorCanvas.width,visorCanvas.height);
        visorInfo.textContent='Sprite '+(visorIdx+1)+' de '+frames.length+' ('+f.w+'×'+f.h+'px) '+(seleccionados[visorIdx]===false?'❌':'✅')+(noAplicar[visorIdx]?' 🔒':'');
        visorCoords.textContent='📍 X:'+f.x+' Y:'+f.y+' | W:'+f.w+' H:'+f.h;
        visorW.textContent=f.w;visorH.textContent=f.h;
    }
    
    function cerrarVisor(){visorOverlay.classList.remove('active');resizePreview();mostrarMiniaturas();}
    visorPrev.onclick=function(){if(visorIdx>0){visorIdx--;mostrarEnVisor();visorPrev.disabled=(visorIdx===0);visorNext.disabled=(visorIdx===frames.length-1);visorToggle.textContent=t.visorToggle;}};
    visorNext.onclick=function(){if(visorIdx<frames.length-1){visorIdx++;mostrarEnVisor();visorPrev.disabled=(visorIdx===0);visorNext.disabled=(visorIdx===frames.length-1);visorToggle.textContent=t.visorToggle;}};
    visorToggle.onclick=function(){toggleSeleccion(visorIdx);mostrarEnVisor();visorToggle.textContent=t.visorToggle;};
    visorClose.onclick=cerrarVisor;visorOverlay.addEventListener('click',function(e){if(e.target===visorOverlay)cerrarVisor();});

    // ============ AJUSTES (MODO 4 = ANCHO IZQUIERDA) ============
    window.ajustarSprite=function(dy1,modo,dw,dh){
        if(!frames[visorIdx])return;
        var f=frames[visorIdx],w=sprite.width,h=sprite.height;
        if(modo===0){var ny=Math.max(0,f.y-dy1);f.h+=(f.y-ny);f.y=ny;}
        else if(modo===1)f.h=Math.max(2,Math.min(h-f.y,f.h+dy1));
        else if(modo===2)f.w=Math.max(2,Math.min(w-f.x,f.w+dw));
        else if(modo===3)f.h=Math.max(2,Math.min(h-f.y,f.h+dh));
        else if(modo===4){if(dy1>0){var nuevoX=Math.max(0,f.x-dy1);f.w+=(f.x-nuevoX);f.x=nuevoX;}else{var reduccion=Math.min(-dy1,f.w-2);f.x+=reduccion;f.w-=reduccion;}}
        mostrarEnVisor();resizePreview();
    };
    window.aplicarTamanoATodos=function(){if(!frames[visorIdx])return;var f=frames[visorIdx],nuevoW=f.w,nuevoH=f.h,count=0,saltados=0;for(var i=0;i<frames.length;i++){if(noAplicar[i]){saltados++;continue;}if(!frames[i].vacio){frames[i].w=Math.min(nuevoW,sprite.width-frames[i].x);frames[i].h=Math.min(nuevoH,sprite.height-frames[i].y);count++;}}resizePreview();mostrarMiniaturas();log('📐 '+nuevoW+'×'+nuevoH+'px → '+count+' sprites'+(saltados>0?' ('+saltados+' bloqueados)':''));};
    window.noAplicarASprite=function(){noAplicar[visorIdx]=!noAplicar[visorIdx];mostrarEnVisor();mostrarMiniaturas();log(noAplicar[visorIdx]?t.bloqueado+' '+(visorIdx+1):t.desbloqueado+' '+(visorIdx+1));};

    // ============ CARGAR IMAGEN ============
    document.getElementById('dropZone').onclick=function(){document.getElementById('fileInput').click();};
    document.getElementById('fileInput').onchange=function(e){if(e.target.files[0])cargar(e.target.files[0]);};
    document.getElementById('dropZone').addEventListener('dragover',function(e){e.preventDefault();});
    document.getElementById('dropZone').addEventListener('drop',function(e){e.preventDefault();if(e.dataTransfer.files[0])cargar(e.dataTransfer.files[0]);});

    function cargar(file){
        var nombre=file.name||'';
        currentFileFullName=nombre;
        currentFileName=nombre.replace(/\.(png|jpg|webp|jpeg)$/i,'');
        var match=nombre.match(/\((\d+)[\s_x](\d+)\)/);
        var tam=match?{w:parseInt(match[1]),h:parseInt(match[2])}:null;
        var nombreLimpio=limpiarNombre(nombre);
        if(nombreLimpio&&!fileNameInput.value){fileNameInput.value=nombreLimpio;}
        var r=new FileReader();
        r.onload=function(ev){
            var img=new Image();
            img.onload=function(){
                sprite=img;
                document.getElementById('configSection').style.display='block';
                document.getElementById('exportSection').style.display='block';
                log(t.logImage+': '+img.width+'×'+img.height+'px');
                if(tam){
                    log(t.logDetectado+': '+tam.w+'×'+tam.h+'px');
                    // CORREGIDO: Math.round en lugar de Math.floor
                    var cols=Math.round(img.width/tam.w),rows=Math.round(img.height/tam.h);
                    if(cols<1)cols=1;if(rows<1)rows=1;
                    frames=[];
                    for(var y=0;y<rows;y++){for(var x=0;x<cols;x++){var px=x*tam.w,py=y*tam.h;if(px<img.width&&py<img.height)frames.push({x:px,y:py,w:Math.min(tam.w,img.width-px),h:Math.min(tam.h,img.height-py),vacio:false});}}
                    seleccionados={};for(var i=0;i<frames.length;i++)seleccionados[i]=true;
                    noAplicar={};for(var i=0;i<frames.length;i++)noAplicar[i]=false;
                    totalSpan.textContent=frames.length;infoExtra.textContent=tam.w+'×'+tam.h+'px · '+cols+'×'+rows;
                    actualizarContador();resizePreview();mostrarMiniaturas();
                    log('📐 '+frames.length+' sprites '+t.creados+' ('+tam.w+'×'+tam.h+'px, '+cols+'×'+rows+')');
                    guardarConfigAuto();
                    agregarHistorial(nombreLimpio,img.width,img.height,tam.w,tam.h,frames.length);
                }else{detectarSprites();}
            };
            img.src=ev.target.result;
        };
        r.readAsDataURL(file);
    }

    // ============ HISTORIAL ============
    function cargarHistorial(){try{return JSON.parse(localStorage.getItem('sprite_splitter_history')||'[]');}catch(e){return[];}}
    function guardarHistorial(h){localStorage.setItem('sprite_splitter_history',JSON.stringify(h.slice(0,50)));}
    function agregarHistorial(nombre,iw,ih,fw,fh,total){
        var h=cargarHistorial();
        h.unshift({nombre:nombre,imagen:{w:iw,h:ih},frame:{w:fw,h:fh},total:total,fecha:new Date().toLocaleString()});
        guardarHistorial(h);mostrarHistorial();
    }
    function mostrarHistorial(){
        var h=cargarHistorial(),list=document.getElementById('historyList');
        if(h.length===0){list.innerHTML='<span style="color:#444;font-size:9px;">Sin historial</span>';return;}
        var html='';
        for(var i=0;i<Math.min(h.length,20);i++){html+='<div class="history-item" data-idx="'+i+'"><span class="h-name">'+h[i].nombre+'</span><span class="h-info">'+h[i].frame.w+'×'+h[i].frame.h+'px · '+h[i].total+' sprites</span><span class="h-del" data-del="'+i+'">✕</span></div>';}
        list.innerHTML=html;
        document.querySelectorAll('.history-item .h-del').forEach(function(el){el.onclick=function(e){e.stopPropagation();eliminarHistorial(parseInt(this.dataset.del));};});
        document.querySelectorAll('.history-item').forEach(function(el){el.onclick=function(){cargarDesdeHistorial(parseInt(this.dataset.idx));};});
    }
    function eliminarHistorial(idx){var h=cargarHistorial();h.splice(idx,1);guardarHistorial(h);mostrarHistorial();log('🗑️ Historial eliminado');}
    document.getElementById('clearHistoryBtn').onclick=function(){localStorage.removeItem('sprite_splitter_history');mostrarHistorial();log('🗑️ Historial vaciado');};
    function cargarDesdeHistorial(idx){var h=cargarHistorial();if(!h[idx])return;fileNameInput.value=h[idx].nombre;log('📋 Cargado: '+h[idx].nombre);}

    // ============ GUARDAR CONFIG ============
    function guardarConfigAuto(){
        if(!sprite||frames.length===0||!currentFileName)return;
        var config={imagen:{w:sprite.width,h:sprite.height},sprites:frames.map(function(f){return{x:f.x,y:f.y,w:f.w,h:f.h};})};
        guardarArchivoEnConfig(new Blob([JSON.stringify(config,null,2)],{type:'application/json'}),currentFileName+'_config.json');
    }
    function guardarArchivoEnConfig(blob,nombre){
        if(window.resolveLocalFileSystemURL&&window.cordova&&cordova.file){
            window.resolveLocalFileSystemURL(cordova.file.externalRootDirectory,function(rootDir){
                rootDir.getDirectory('Sprite Splitter',{create:true,exclusive:false},function(spriteDir){
                    spriteDir.getDirectory('config',{create:true,exclusive:false},function(configDir){
                        configDir.getFile(nombre,{create:true,exclusive:false},function(entry){
                            entry.createWriter(function(w){w.onwriteend=function(){log(t.configGuardada+': '+nombre);};w.onerror=function(){log('Error config','err');};w.write(blob);});
                        });
                    });
                });
            });
        }else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nombre;document.body.appendChild(a);a.click();document.body.removeChild(a);log(t.configGuardada+': '+nombre);}
    }
    function guardarEnDir(dir,nombre,blob,resolve,reject){
        dir.getFile(nombre,{create:true,exclusive:false},function(entry){
            entry.createWriter(function(w){w.onwriteend=function(){log('✅ '+nombre);resolve();};w.onerror=reject;w.write(blob);},reject);
        },reject);
    }
    function guardarArchivo(blob,nombre,subCarpeta){
        return new Promise(function(resolve,reject){
            if(window.resolveLocalFileSystemURL&&window.cordova&&cordova.file){
                window.resolveLocalFileSystemURL(cordova.file.externalRootDirectory,function(rootDir){
                    rootDir.getDirectory('Sprite Splitter',{create:true,exclusive:false},function(spriteDir){
                        if(subCarpeta){spriteDir.getDirectory(subCarpeta,{create:true,exclusive:false},function(subDir){guardarEnDir(subDir,nombre,blob,resolve,reject);},function(){guardarEnDir(spriteDir,nombre,blob,resolve,reject);});}
                        else{guardarEnDir(spriteDir,nombre,blob,resolve,reject);}
                    },reject);
                },reject);
            }else{var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nombre;document.body.appendChild(a);a.click();document.body.removeChild(a);log('✅ '+nombre);resolve();}
        });
    }

    // ============ IMPORTAR CONFIG ============
    document.getElementById('saveConfigBtn').onclick=function(){if(!sprite||frames.length===0){log(t.noSpritesWarn,'warn');return;}guardarConfigAuto();};
    document.getElementById('loadConfigBtn').onclick=function(){document.getElementById('loadConfigInput').click();};
    document.getElementById('loadConfigInput').onchange=function(e){
        var file=e.target.files[0];if(!file||!sprite)return;
        var reader=new FileReader();
        reader.onload=function(ev){
            try{var config=JSON.parse(ev.target.result);
                if(config.sprites&&config.sprites.length>0){
                    frames=config.sprites.map(function(s){return{x:s.x,y:s.y,w:s.w,h:s.h,vacio:false};});
                    seleccionados={};for(var i=0;i<frames.length;i++)seleccionados[i]=true;
                    noAplicar={};for(var i=0;i<frames.length;i++)noAplicar[i]=false;
                    totalSpan.textContent=frames.length;infoExtra.textContent='Importado · '+config.sprites.length+' sprites';
                    actualizarContador();resizePreview();mostrarMiniaturas();
                    log(t.configImportada+': '+config.sprites.length+' sprites');
                }
            }catch(err){log(t.errorConfig,'err');}
        };
        reader.readAsText(file);
    };

    // ============ ANIMACIÓN ============
    var animOverlay=document.getElementById('animOverlay'),animCanvas=document.getElementById('animCanvas');
    var animInfo=document.getElementById('animInfo'),animPlayPause=document.getElementById('animPlayPause');
    var animLoopBtn=document.getElementById('animLoop'),animPlaying=false,animLoop=true,animSpeed=8,animFrame=0,animDir=1,animTimer=null,validosAnim=[];

    document.getElementById('animBtn').onclick=function(){
        if(!sprite||frames.length===0){log(t.noSpritesWarn,'warn');return;}
        validosAnim=frames.filter(function(f,idx){return!f.vacio&&seleccionados[idx]!==false;});
        if(validosAnim.length===0){log(t.noSel,'warn');return;}
        animFrame=0;animDir=1;animPlaying=true;animLoop=true;animSpeed=parseInt(document.getElementById('animSpeed').value)||8;
        animOverlay.classList.add('active');animPlayPause.textContent='⏯️ Pausar';animLoopBtn.textContent='🔁 Loop: ON';
        document.getElementById('animSpeedVal').textContent=animSpeed+'fps';animInfo.textContent='Frame 1 de '+validosAnim.length;
        mostrarAnimFrame();iniciarAnimTimer();log('▶️ Reproduciendo '+validosAnim.length+' '+t.frames);
    };
    function mostrarAnimFrame(){
        if(!validosAnim.length)return;var f=validosAnim[animFrame],maxW=window.innerWidth*0.85,maxH=window.innerHeight*0.55,esc=Math.min(maxW/f.w,maxH/f.h,8);
        animCanvas.width=Math.floor(f.w*esc);animCanvas.height=Math.floor(f.h*esc);
        animCanvas.style.width=animCanvas.width+'px';animCanvas.style.height=animCanvas.height+'px';
        var actx=animCanvas.getContext('2d');actx.imageSmoothingEnabled=false;actx.clearRect(0,0,animCanvas.width,animCanvas.height);
        var gs=Math.max(4,Math.floor(8*esc));
        for(var gy=0;gy<animCanvas.height;gy+=gs){for(var gx=0;gx<animCanvas.width;gx+=gs){actx.fillStyle=(Math.floor(gx/gs)+Math.floor(gy/gs))%2===0?'#333':'#222';actx.fillRect(gx,gy,gs,gs);}}
        actx.drawImage(sprite,f.x,f.y,f.w,f.h,0,0,animCanvas.width,animCanvas.height);
        animInfo.textContent='Frame '+(animFrame+1)+' de '+validosAnim.length+' | '+f.w+'×'+f.h+'px | '+animSpeed+'fps';
    }
    function iniciarAnimTimer(){
        if(animTimer)clearInterval(animTimer);
        animTimer=setInterval(function(){if(!animPlaying)return;animFrame+=animDir;
            if(animFrame>=validosAnim.length){if(document.getElementById('animPingPong').checked){animDir=-1;animFrame=validosAnim.length-2;}else if(animLoop){animFrame=0;}else{animFrame=validosAnim.length-1;animPlaying=false;animPlayPause.textContent='▶️ Reproducir';}}
            if(animFrame<0){if(document.getElementById('animPingPong').checked){animDir=1;animFrame=1;}else if(animLoop){animFrame=validosAnim.length-1;}else{animFrame=0;animPlaying=false;animPlayPause.textContent='▶️ Reproducir';}}
            if(animPlaying)mostrarAnimFrame();
        },1000/animSpeed);
    }
    animPlayPause.onclick=function(){animPlaying=!animPlaying;this.textContent=animPlaying?'⏯️ Pausar':'▶️ Reproducir';};
    animLoopBtn.onclick=function(){animLoop=!animLoop;this.textContent=animLoop?'🔁 Loop: ON':'🔁 Loop: OFF';};
    document.getElementById('animSpeed').oninput=function(){animSpeed=parseInt(this.value);document.getElementById('animSpeedVal').textContent=animSpeed+'fps';};
    document.getElementById('animClose').onclick=function(){animPlaying=false;if(animTimer)clearInterval(animTimer);animOverlay.classList.remove('active');};
    animOverlay.addEventListener('click',function(e){if(e.target===animOverlay){animPlaying=false;if(animTimer)clearInterval(animTimer);animOverlay.classList.remove('active');}});

    // ============ EXPORTAR ============
    function pausar(ms){return new Promise(function(r){setTimeout(r,ms);});}
    async function exportarFrames(){
        var indices=[];for(var k in seleccionados){if(seleccionados[k])indices.push(parseInt(k));}indices.sort(function(a,b){return a-b;});
        if(indices.length===0){log(t.noSel,'warn');return;}
        var nb=fileNameInput.value.trim()||'sprite',carpetaDestino=limpiarNombre(currentFileFullName||'sprites');
        exportBtn.disabled=true;exportBtn.textContent='⏳...';exportStatus.style.display='block';
        log(t.carpeta+': Sprite Splitter/'+carpetaDestino+'/');
        var total=indices.length,ok=0,errs=0,cnt=0;
        for(var j=0;j<total;j++){var i=indices[j],f=frames[i],c=document.createElement('canvas');c.width=f.w;c.height=f.h;var cx=c.getContext('2d');cx.clearRect(0,0,f.w,f.h);cx.drawImage(sprite,f.x,f.y,f.w,f.h,0,0,f.w,f.h);
            try{var blob=await new Promise(function(r){c.toBlob(function(b){r(b);},'image/png');});cnt++;var na=nb+'_'+cnt+'.png';await guardarArchivo(blob,na,carpetaDestino);ok++;exportStatus.innerHTML='⏳ '+ok+'/'+total+' - '+na;await pausar(250);}catch(e){errs++;log('Error: '+e,'err');}
        }
        exportBtn.disabled=false;exportBtn.textContent='📦 '+t.exportBtn.replace('📦 ','');
        exportStatus.innerHTML='✅ '+ok+' sprites en Sprite Splitter/'+carpetaDestino+'/'+(errs>0?' ('+errs+' errores)':'');exportStatus.style.background='rgba(107,203,119,0.2)';exportStatus.style.borderColor='#6bcb77';log(ok+' '+t.exportado);
    }

    // ============ EVENTOS ============
    document.getElementById('detectBtn').onclick=detectarSprites;exportBtn.onclick=exportarFrames;
    document.getElementById('selectAllBtn').onclick=function(){for(var i=0;i<frames.length;i++)seleccionados[i]=true;actualizarContador();resizePreview();mostrarMiniaturas();};
    document.getElementById('deselectAllBtn').onclick=function(){for(var i=0;i<frames.length;i++)seleccionados[i]=false;actualizarContador();resizePreview();mostrarMiniaturas();};
    ['padding','minSize','alphaThreshold'].forEach(function(id){var el=document.getElementById(id);var ve=document.getElementById(id==='alphaThreshold'?'alphaVal':(id==='padding'?'paddingVal':'minSizeVal'));el.oninput=function(){ve.textContent=this.value+(id==='alphaThreshold'?'':'px');};el.onchange=function(){if(sprite)detectarSprites();};});
    window.addEventListener('resize',function(){if(sprite)resizePreview();});
    log(t.logReady);mostrarHistorial();
})();