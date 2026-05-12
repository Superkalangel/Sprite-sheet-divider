(function() {
    // ============ BURBUJAS ============
    (function(){var c=document.getElementById('bubbles');for(var i=0;i<25;i++){var b=document.createElement('div');b.className='bubble';var s=Math.random()*50+20;b.style.width=s+'px';b.style.height=s+'px';b.style.left=Math.random()*100+'%';b.style.animationDuration=(Math.random()*10+8)+'s';b.style.animationDelay=(Math.random()*10)+'s';c.appendChild(b);}})();

    var logEl = document.getElementById('log');
    function log(m) { logEl.innerHTML = '<span>> ' + m + '</span><br>' + logEl.innerHTML; }
    function getDPR() { return window.devicePixelRatio || 1; }

    var sprite = null, frames = [], currentRect = null;
    var hasSelection = false, activeIdx = -1, scale = 1, currentFileName = '';
    var preCan = document.getElementById('previewCanvas'), pctx = preCan.getContext('2d');
    var selOverlay = document.getElementById('selOverlay');
    var livePreview = document.getElementById('livePreview'), liveCanvas = document.getElementById('liveCanvas'), liveCtx = liveCanvas.getContext('2d');
    var liveInfo = document.getElementById('liveInfo');
    var spriteMinis = document.getElementById('spriteMinis'), frameCount = document.getElementById('frameCount');
    var vX = document.getElementById('vX'), vY = document.getElementById('vY');
    var vW = document.getElementById('vW'), vH = document.getElementById('vH');
    var inpW = document.getElementById('inpW'), inpH = document.getElementById('inpH');
    var fileNameInput = document.getElementById('fileNameInput');

    function limpiarNombre(nombre) {
        var sinExt = nombre.replace(/\.(png|jpg|webp|jpeg)$/i, '');
        var limpio = sinExt.replace(/\((\d+)[\s_x](\d+)\)$/, '').trim();
        limpio = limpio.replace(/[\s_]+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
        return limpio || 'sprites';
    }

    function autoExpand(px, py) {
        if (!sprite) return { x: px, y: py, w: 64, h: 64 };
        var alpha = 10;
        var tc = document.createElement('canvas'); tc.width = sprite.width; tc.height = sprite.height;
        var tctx = tc.getContext('2d'); tctx.drawImage(sprite, 0, 0);
        var idata = tctx.getImageData(0, 0, sprite.width, sprite.height);
        var pix = idata.data, w = sprite.width, h = sprite.height;
        var idx = (py * w + px) * 4 + 3;
        if (pix[idx] < alpha) return { x: px, y: py, w: 64, h: 64 };
        var visitados = new Uint8Array(w * h), cola = [[px, py]];
        visitados[py * w + px] = 1;
        var minX = px, maxX = px, minY = py, maxY = py;
        while (cola.length > 0) {
            var p = cola.shift(), cx = p[0], cy = p[1];
            if (cx < minX) minX = cx; if (cx > maxX) maxX = cx;
            if (cy < minY) minY = cy; if (cy > maxY) maxY = cy;
            var vec = [[cx-1,cy],[cx+1,cy],[cx,cy-1],[cx,cy+1],[cx-1,cy-1],[cx+1,cy-1],[cx-1,cy+1],[cx+1,cy+1]];
            for (var n = 0; n < 8; n++) {
                var nx = vec[n][0], ny = vec[n][1];
                if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                    var id = ny * w + nx;
                    if (!visitados[id]) { visitados[id] = 1; if (pix[id * 4 + 3] >= alpha) cola.push([nx, ny]); }
                }
            }
        }
        return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
    }

    preCan.addEventListener('click', function(e) {
        if (!sprite) return;
        var rect = preCan.getBoundingClientRect();
        var imgX = Math.floor((e.clientX - rect.left) / scale);
        var imgY = Math.floor((e.clientY - rect.top) / scale);
        if (imgX < 0 || imgY < 0 || imgX >= sprite.width || imgY >= sprite.height) return;
        currentRect = autoExpand(imgX, imgY);
        hasSelection = true; activeIdx = -1;
        updateAll();
        log('📍 (' + currentRect.x + ',' + currentRect.y + ') ' + currentRect.w + '×' + currentRect.h + 'px');
    });

    window.nudge = function(dx, dy) {
        if (!hasSelection || !currentRect) return;
        if (dx > 0) currentRect.x = Math.min(sprite.width - currentRect.w, currentRect.x + dx);
        else currentRect.x = Math.max(0, currentRect.x + dx);
        if (dy > 0) currentRect.y = Math.min(sprite.height - currentRect.h, currentRect.y + dy);
        else currentRect.y = Math.max(0, currentRect.y + dy);
        activeIdx = -1; updateAll();
    };

    window.resizeSel = function(dw, dh) {
        if (!hasSelection || !currentRect) return;
        if (dw > 0) currentRect.w = Math.min(sprite.width - currentRect.x, currentRect.w + dw);
        else currentRect.w = Math.max(4, currentRect.w + dw);
        if (dh > 0) currentRect.h = Math.min(sprite.height - currentRect.y, currentRect.h + dh);
        else currentRect.h = Math.max(4, currentRect.h + dh);
        activeIdx = -1; updateAll();
    };

    window.expandLeft = function(d) {
        if (!hasSelection || !currentRect) return;
        if (d > 0) { var nx = Math.max(0, currentRect.x - d); currentRect.w += (currentRect.x - nx); currentRect.x = nx; }
        else { var red = Math.min(-d, currentRect.w - 2); currentRect.x += red; currentRect.w -= red; }
        activeIdx = -1; updateAll();
    };

    window.expandRight = function(d) {
        if (!hasSelection || !currentRect) return;
        if (d > 0) currentRect.w = Math.min(sprite.width - currentRect.x, currentRect.w + d);
        else currentRect.w = Math.max(4, currentRect.w + d);
        activeIdx = -1; updateAll();
    };

    window.applyWH = function() {
        if (!hasSelection || !currentRect) return;
        currentRect.w = Math.max(4, parseInt(inpW.value) || 64);
        currentRect.h = Math.max(4, parseInt(inpH.value) || 64);
        if (currentRect.x + currentRect.w > sprite.width) currentRect.w = sprite.width - currentRect.x;
        if (currentRect.y + currentRect.h > sprite.height) currentRect.h = sprite.height - currentRect.y;
        activeIdx = -1; updateAll();
    };

    document.getElementById('saveBtn').onclick = function() {
        if (!hasSelection || !currentRect) return;
        if (activeIdx >= 0) {
            frames[activeIdx] = { x: currentRect.x, y: currentRect.y, w: currentRect.w, h: currentRect.h };
            log('✏️ Frame #' + (activeIdx+1) + ' actualizado');
        } else {
            frames.push({ x: currentRect.x, y: currentRect.y, w: currentRect.w, h: currentRect.h });
            activeIdx = frames.length - 1;
            log('✅ Guardado #' + frames.length);
        }
        updateAll();
    };

    document.getElementById('deleteBtn').onclick = function() {
        if (activeIdx >= 0 && frames.length > 0) {
            frames.splice(activeIdx, 1);
            hasSelection = false; currentRect = null; activeIdx = -1;
            updateAll(); log('🗑️ Frame eliminado');
        } else if (hasSelection) {
            hasSelection = false; currentRect = null;
            updateAll(); log('✖ Selección limpiada');
        }
    };

    document.getElementById('clearSelBtn').onclick = function() {
        hasSelection = false; currentRect = null; activeIdx = -1;
        updateAll(); log('✖ Selección limpiada');
    };

    window.selectFrame = function(idx) {
        if (idx === activeIdx) { activeIdx = -1; hasSelection = false; currentRect = null; }
        else { activeIdx = idx; currentRect = { x: frames[idx].x, y: frames[idx].y, w: frames[idx].w, h: frames[idx].h }; hasSelection = true; }
        updateAll();
    };

    function updateAll() { updateCoords(); updateOverlay(); updateLivePreview(); updateMiniList(); drawPreview(); }

    function updateCoords() {
        if (!hasSelection || !currentRect) { vX.textContent = '-'; vY.textContent = '-'; vW.textContent = '-'; vH.textContent = '-'; inpW.value = ''; inpH.value = ''; return; }
        vX.textContent = currentRect.x; vY.textContent = currentRect.y;
        vW.textContent = currentRect.w; vH.textContent = currentRect.h;
        inpW.value = currentRect.w; inpH.value = currentRect.h;
    }

    function updateOverlay() {
        if (!hasSelection || !currentRect || !sprite) { selOverlay.style.display = 'none'; return; }
        selOverlay.style.display = 'block';
        selOverlay.style.left = (currentRect.x * scale) + 'px';
        selOverlay.style.top = (currentRect.y * scale) + 'px';
        selOverlay.style.width = (currentRect.w * scale) + 'px';
        selOverlay.style.height = (currentRect.h * scale) + 'px';
    }

    function updateLivePreview() {
        if (!hasSelection || !currentRect || !sprite) { livePreview.style.display = 'none'; return; }
        livePreview.style.display = 'block';
        var maxP = 250, esc = Math.min(maxP / currentRect.w, maxP / currentRect.h, 4);
        var dw = Math.floor(currentRect.w * esc), dh = Math.floor(currentRect.h * esc);
        liveCanvas.width = dw; liveCanvas.height = dh;
        liveCanvas.style.width = dw + 'px'; liveCanvas.style.height = dh + 'px';
        var gs = Math.max(4, Math.floor(8 * esc));
        for (var gy = 0; gy < dh; gy += gs) { for (var gx = 0; gx < dw; gx += gs) { liveCtx.fillStyle = (Math.floor(gx/gs) + Math.floor(gy/gs)) % 2 === 0 ? '#ccc' : '#fff'; liveCtx.fillRect(gx, gy, gs, gs); } }
        liveCtx.imageSmoothingEnabled = false;
        liveCtx.drawImage(sprite, currentRect.x, currentRect.y, currentRect.w, currentRect.h, 0, 0, dw, dh);
        liveInfo.textContent = currentRect.w + '×' + currentRect.h + 'px · ×' + esc.toFixed(1);
    }

    function drawPreview() {
        if (!sprite) return;
        var maxW = Math.min(700, window.innerWidth - 32);
        scale = Math.min(maxW / sprite.width, 0.95);
        var cw = Math.floor(sprite.width * scale), ch = Math.floor(sprite.height * scale), dpr = getDPR();
        preCan.style.width = cw + 'px'; preCan.style.height = ch + 'px';
        preCan.width = cw * dpr; preCan.height = ch * dpr;
        pctx.setTransform(1, 0, 0, 1, 0, 0); pctx.scale(dpr, dpr); pctx.imageSmoothingEnabled = false;
        pctx.clearRect(0, 0, cw, ch); pctx.drawImage(sprite, 0, 0, cw, ch);
        frames.forEach((f, i) => {
            var rx = f.x * scale, ry = f.y * scale, rw = f.w * scale, rh = f.h * scale;
            pctx.fillStyle = i === activeIdx ? 'rgba(255,217,61,0.2)' : 'rgba(107,203,119,0.08)';
            pctx.strokeStyle = i === activeIdx ? '#ffd93d' : '#6bcb77';
            pctx.lineWidth = i === activeIdx ? 2 : 1;
            pctx.fillRect(rx, ry, rw, rh); pctx.strokeRect(rx, ry, rw, rh);
            pctx.fillStyle = '#fff'; pctx.font = 'bold 7px monospace'; pctx.fillText(''+(i+1), rx + 2, ry + 8);
        });
        updateOverlay();
    }

    function updateMiniList() {
        frameCount.textContent = frames.length;
        if (frames.length === 0) { spriteMinis.innerHTML = '<span style="color:#444;font-size:9px;">Sin recortes</span>'; return; }
        var html = '';
        for (var i = 0; i < Math.min(frames.length, 15); i++) {
            var f = frames[i], esc = Math.min(36 / Math.max(f.w, f.h), 1);
            html += '<div class="mini-sprite' + (i === activeIdx ? ' active' : '') + '" onclick="selectFrame(' + i + ')"><canvas width="' + Math.ceil(f.w*esc) + '" height="' + Math.ceil(f.h*esc) + '" data-idx="' + i + '"></canvas><div class="num">' + (i+1) + '</div></div>';
        }
        spriteMinis.innerHTML = html;
        setTimeout(function() {
            document.querySelectorAll('.mini-sprite canvas').forEach(function(c) {
                var idx = parseInt(c.dataset.idx);
                if (idx >= frames.length) return;
                var f = frames[idx], mctx = c.getContext('2d'), esc2 = Math.min(36 / Math.max(f.w, f.h), 1);
                c.width = Math.ceil(f.w * esc2); c.height = Math.ceil(f.h * esc2);
                mctx.drawImage(sprite, f.x, f.y, f.w, f.h, 0, 0, c.width, c.height);
            });
        }, 5);
    }

    // ============ CARGAR ============
    document.getElementById('dropZone').onclick = function() { document.getElementById('fileInput').click(); };
    document.getElementById('fileInput').onchange = function(e) { if (e.target.files[0]) cargar(e.target.files[0]); };
    document.getElementById('dropZone').addEventListener('dragover', function(e) { e.preventDefault(); });
    document.getElementById('dropZone').addEventListener('drop', function(e) { e.preventDefault(); if (e.dataTransfer.files[0]) cargar(e.dataTransfer.files[0]); });

    function cargar(file) {
        currentFileName = file.name || '';
        var nombreLimpio = limpiarNombre(currentFileName);
        if (nombreLimpio && !fileNameInput.value) fileNameInput.value = nombreLimpio;
        var r = new FileReader();
        r.onload = function(ev) {
            var img = new Image();
            img.onload = function() {
                sprite = img; frames = []; hasSelection = false; currentRect = null; activeIdx = -1;
                document.getElementById('configSection').style.display = 'block';
                log('Imagen: ' + img.width + '×' + img.height + 'px');
                drawPreview(); updateCoords(); updateLivePreview(); updateMiniList();
            };
            img.src = ev.target.result;
        };
        r.readAsDataURL(file);
    }

    // ============ EXPORTAR ============
    function guardarArchivo(blob, nombre, subCarpeta) {
        return new Promise(function(resolve, reject) {
            if (window.resolveLocalFileSystemURL && window.cordova && cordova.file) {
                window.resolveLocalFileSystemURL(cordova.file.externalRootDirectory, function(rootDir) {
                    rootDir.getDirectory('Sprite Splitter', {create: true, exclusive: false}, function(spriteDir) {
                        var dirDestino = spriteDir;
                        if (subCarpeta) {
                            spriteDir.getDirectory(subCarpeta, {create: true, exclusive: false}, function(subDir) {
                                guardarEnDir(subDir, nombre, blob, resolve, reject);
                            }, function() { guardarEnDir(spriteDir, nombre, blob, resolve, reject); });
                        } else { guardarEnDir(spriteDir, nombre, blob, resolve, reject); }
                    }, reject);
                }, reject);
            } else {
                var url = URL.createObjectURL(blob), a = document.createElement('a');
                a.href = url; a.download = nombre;
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                setTimeout(function() { URL.revokeObjectURL(url); }, 200);
                log('✅ ' + nombre); resolve();
            }
        });
    }

    function guardarEnDir(dir, nombre, blob, resolve, reject) {
        dir.getFile(nombre, {create: true, exclusive: false}, function(entry) {
            entry.createWriter(function(writer) {
                writer.onwriteend = function() { log('✅ ' + nombre); resolve(); };
                writer.onerror = reject; writer.write(blob);
            }, reject);
        }, reject);
    }

    document.getElementById('exportBtn').onclick = async function() {
        if (!sprite || frames.length === 0) { log('No hay recortes'); return; }
        var nb = fileNameInput.value.trim() || 'sprite';
        var carpetaDestino = limpiarNombre(currentFileName || 'sprites');
        var ok = 0;
        log('📁 Carpeta: Sprite Splitter/' + carpetaDestino + '/');
        for (var i = 0; i < frames.length; i++) {
            var f = frames[i], c = document.createElement('canvas');
            c.width = f.w; c.height = f.h;
            var cx = c.getContext('2d');
            cx.drawImage(sprite, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h);
            try {
                var blob = await new Promise(function(r) { c.toBlob(r, 'image/png'); });
                await guardarArchivo(blob, nb + '_' + (i+1) + '.png', carpetaDestino);
                ok++;
            } catch (err) { log('Error: ' + err); }
        }
        log('✅ ' + ok + ' frames exportados a ' + carpetaDestino + '/');
    };

    window.addEventListener('resize', function() { if (sprite) drawPreview(); });
    log('✅ Toca un sprite → auto-expande → ajusta → guarda.');
})();