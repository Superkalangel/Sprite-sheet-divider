(function() {
    // BURBUJAS
    (function(){var c=document.getElementById('bubbles');for(var i=0;i<25;i++){var b=document.createElement('div');b.className='bubble';var s=Math.random()*50+20;b.style.width=s+'px';b.style.height=s+'px';b.style.left=Math.random()*100+'%';b.style.animationDuration=(Math.random()*10+8)+'s';b.style.animationDelay=(Math.random()*10)+'s';c.appendChild(b);}})();

    var logEl = document.getElementById('log');
    function log(m) { logEl.innerHTML = '<span>> ' + m + '</span><br>' + logEl.innerHTML; }

    var imagenes = []; // Array de {img, nombre}
    var spriteW = 64, spriteH = 64, cols = 4, padding = 0;
    var preCan = document.getElementById('previewCanvas'), pctx = preCan.getContext('2d');
    var miniGrid = document.getElementById('miniGrid');
    var imageCount = document.getElementById('imageCount');
    var infoText = document.getElementById('infoText');

    document.getElementById('dropZone').onclick = function() { document.getElementById('fileInput').click(); };
    document.getElementById('fileInput').onchange = function(e) {
        if (e.target.files.length > 0) {
            for (var i = 0; i < e.target.files.length; i++) {
                cargarImagen(e.target.files[i]);
            }
        }
    };
    document.getElementById('dropZone').addEventListener('dragover', function(e) { e.preventDefault(); });
    document.getElementById('dropZone').addEventListener('drop', function(e) {
        e.preventDefault();
        if (e.dataTransfer.files.length > 0) {
            for (var i = 0; i < e.dataTransfer.files.length; i++) {
                cargarImagen(e.dataTransfer.files[i]);
            }
        }
    });

    function cargarImagen(file) {
        var reader = new FileReader();
        reader.onload = function(ev) {
            var img = new Image();
            img.onload = function() {
                imagenes.push({ img: img, nombre: file.name });
                if (imagenes.length === 1) {
                    document.getElementById('configSection').style.display = 'block';
                    spriteW = img.width; spriteH = img.height;
                    document.getElementById('spriteW').value = spriteW;
                    document.getElementById('spriteH').value = spriteH;
                }
                actualizarTodo();
                log('📷 ' + file.name + ' (' + img.width + '×' + img.height + 'px)');
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }

    function actualizarTodo() {
        actualizarMiniaturas();
        actualizarVista();
    }

    function actualizarMiniaturas() {
        imageCount.textContent = imagenes.length;
        if (imagenes.length === 0) {
            miniGrid.innerHTML = '<span style="color:#444;font-size:9px;">Sin imágenes</span>';
            return;
        }
        var html = '';
        for (var i = 0; i < Math.min(imagenes.length, 24); i++) {
            var img = imagenes[i].img;
            var esc = Math.min(36 / Math.max(img.width, img.height), 1);
            html += '<div class="mini-item">' +
                '<canvas width="' + Math.ceil(img.width*esc) + '" height="' + Math.ceil(img.height*esc) + '" data-idx="' + i + '"></canvas>' +
                '<div class="num">' + (i+1) + '</div>' +
                '<div class="del" onclick="eliminarImagen(' + i + ')">✕</div>' +
                '</div>';
        }
        if (imagenes.length > 24) html += '<div style="color:#6bcb77;padding:3px;font-size:8px;">+ ' + (imagenes.length-24) + ' más</div>';
        miniGrid.innerHTML = html;
        setTimeout(function() {
            document.querySelectorAll('.mini-item canvas').forEach(function(c) {
                var idx = parseInt(c.dataset.idx);
                if (idx >= imagenes.length) return;
                var img = imagenes[idx].img;
                var mctx = c.getContext('2d');
                var esc2 = Math.min(36 / Math.max(img.width, img.height), 1);
                c.width = Math.ceil(img.width * esc2); c.height = Math.ceil(img.height * esc2);
                mctx.drawImage(img, 0, 0, c.width, c.height);
            });
        }, 5);
    }

    window.eliminarImagen = function(idx) {
        imagenes.splice(idx, 1);
        actualizarTodo();
        log('🗑️ Imagen ' + (idx+1) + ' eliminada');
    };

    window.actualizarVista = function() {
        spriteW = parseInt(document.getElementById('spriteW').value) || 64;
        spriteH = parseInt(document.getElementById('spriteH').value) || 64;
        cols = parseInt(document.getElementById('colsInput').value) || 4;
        padding = parseInt(document.getElementById('paddingInput').value) || 0;
        
        if (imagenes.length === 0) return;
        
        var rows = Math.ceil(imagenes.length / cols);
        var sheetW = cols * (spriteW + padding) + padding;
        var sheetH = rows * (spriteH + padding) + padding;
        
        preCan.width = sheetW;
        preCan.height = sheetH;
        preCan.style.width = Math.min(sheetW, 700) + 'px';
        preCan.style.height = Math.min(sheetH, 400) + 'px';
        
        pctx.clearRect(0, 0, sheetW, sheetH);
        
        // Fondo de ajedrez
        var gs = 16;
        for (var gy = 0; gy < sheetH; gy += gs) {
            for (var gx = 0; gx < sheetW; gx += gs) {
                pctx.fillStyle = (Math.floor(gx/gs) + Math.floor(gy/gs)) % 2 === 0 ? '#333' : '#222';
                pctx.fillRect(gx, gy, gs, gs);
            }
        }
        
        imagenes.forEach(function(item, i) {
            var row = Math.floor(i / cols);
            var col = i % cols;
            var x = padding + col * (spriteW + padding);
            var y = padding + row * (spriteH + padding);
            
            pctx.fillStyle = 'rgba(107,203,119,0.1)';
            pctx.strokeStyle = '#6bcb77';
            pctx.lineWidth = 1;
            pctx.fillRect(x, y, spriteW, spriteH);
            pctx.strokeRect(x, y, spriteW, spriteH);
            
            var esc = Math.min(spriteW / item.img.width, spriteH / item.img.height);
            var dw = Math.floor(item.img.width * esc);
            var dh = Math.floor(item.img.height * esc);
            var dx = x + Math.floor((spriteW - dw) / 2);
            var dy = y + Math.floor((spriteH - dh) / 2);
            
            pctx.imageSmoothingEnabled = false;
            pctx.drawImage(item.img, dx, dy, dw, dh);
            
            pctx.fillStyle = '#fff';
            pctx.font = 'bold 8px monospace';
            pctx.fillText(i+1, x + 2, y + 10);
        });
        
        infoText.textContent = imagenes.length + ' imágenes · ' + sheetW + '×' + sheetH + 'px · ' + cols + '×' + rows;
    };

    window.autoAjustar = function() {
        if (imagenes.length === 0) return;
        var maxW = 0, maxH = 0;
        imagenes.forEach(function(item) {
            if (item.img.width > maxW) maxW = item.img.width;
            if (item.img.height > maxH) maxH = item.img.height;
        });
        document.getElementById('spriteW').value = maxW;
        document.getElementById('spriteH').value = maxH;
        document.getElementById('colsInput').value = Math.ceil(Math.sqrt(imagenes.length));
        actualizarVista();
        log('🔍 Auto-ajustado: ' + maxW + '×' + maxH + 'px');
    };

    window.ordenarPorNombre = function() {
        imagenes.sort(function(a, b) { return a.nombre.localeCompare(b.nombre); });
        actualizarTodo();
        log('📋 Ordenado por nombre');
    };

    window.limpiarTodo = function() {
        imagenes = [];
        actualizarTodo();
        log('🗑️ Todo limpiado');
    };

    // ============ EXPORTAR ============
    document.getElementById('exportBtn').onclick = function() {
        if (imagenes.length === 0) { log('No hay imágenes'); return; }
        
        var sheetW = cols * (spriteW + padding) + padding;
        var sheetH = Math.ceil(imagenes.length / cols) * (spriteH + padding) + padding;
        
        var canvas = document.createElement('canvas');
        canvas.width = sheetW;
        canvas.height = sheetH;
        var ctx = canvas.getContext('2d');
        
        ctx.clearRect(0, 0, sheetW, sheetH);
        
        imagenes.forEach(function(item, i) {
            var row = Math.floor(i / cols);
            var col = i % cols;
            var x = padding + col * (spriteW + padding);
            var y = padding + row * (spriteH + padding);
            
            var esc = Math.min(spriteW / item.img.width, spriteH / item.img.height);
            var dw = Math.floor(item.img.width * esc);
            var dh = Math.floor(item.img.height * esc);
            var dx = x + Math.floor((spriteW - dw) / 2);
            var dy = y + Math.floor((spriteH - dh) / 2);
            
            ctx.drawImage(item.img, dx, dy, dw, dh);
        });
        
        var nombre = document.getElementById('fileNameInput').value.trim() || 'spritesheet';
        
        canvas.toBlob(function(blob) {
            if (window.resolveLocalFileSystemURL && window.cordova && cordova.file) {
                window.resolveLocalFileSystemURL(cordova.file.externalRootDirectory, function(rootDir) {
                    rootDir.getDirectory('Sprite Splitter', {create: true}, function(dir) {
                        dir.getFile(nombre + '.png', {create: true, exclusive: false}, function(entry) {
                            entry.createWriter(function(writer) {
                                writer.onwriteend = function() { log('✅ ' + nombre + '.png exportado'); };
                                writer.onerror = function() { log('Error al guardar'); };
                                writer.write(blob);
                            });
                        });
                    });
                });
            } else {
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url; a.download = nombre + '.png';
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                setTimeout(function() { URL.revokeObjectURL(url); }, 200);
                log('✅ ' + nombre + '.png descargado');
            }
        }, 'image/png');
    };

    window.addEventListener('resize', function() { actualizarVista(); });
    log('✅ Selecciona múltiples imágenes para crear tu hoja.');
})();