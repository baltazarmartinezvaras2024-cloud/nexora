const NEXORA_CLAVE = 'nexora_carrito_v1';
const NEXORA_RESENAS_CLAVE = 'nexora_resenas_v1';

const FOTO_RESPALDO = 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80';

const DETALLE_PRODUCTOS = {
    'Nexora Pods X1': {
        precio: 35000,
        descripcion: 'Inalámbricos compactos con estuche de carga rápida, conexión estable y sonido nítido para el día a día.',
        puntos: [
            'Tecnología inalámbrica estable de bajo consumo.',
            'Estuche compacto con carga rápida para llevar encima.',
            'Micrófono integrado para llamadas y asistentes de voz.',
            'Ideal para uso diario, estudio y traslados.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Blanco Glacial', 'Azul Nexora'],
        colorSelectId: 'color-x1',
        cantSelectId: 'cant-x1'
    },
    'Nexora Studio Pro': {
        precio: 58000,
        descripcion: 'Over-ear inalámbricos con almohadillas suaves, aislamiento cómodo y graves potentes para estudiar o entrenar.',
        puntos: [
            'Diseño over-ear con almohadillas acolchadas de larga duración.',
            'Graves marcados y sonido envolvente.',
            'Vincha ajustable para mayor comodidad.',
            'Conexión inalámbrica rápida y estable.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Plata', 'Azul Nexora'],
        colorSelectId: 'color-pro',
        cantSelectId: 'cant-pro'
    },
    'Nexora Sport Bass': {
        precio: 42000,
        descripcion: 'Ajuste seguro para entrenamiento, gym y movimiento constante sin que se caigan.',
        puntos: [
            'Sujeción firme pensada para gym, correr y entrenar.',
            'Sonido con potencia para sesiones activas.',
            'Livianos y cómodos durante todo el entrenamiento.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Gris Grafito'],
        colorSelectId: 'color-sport',
        cantSelectId: 'cant-sport'
    },
    'Nexora Key 65 Wireless': {
        precio: 48000,
        descripcion: 'Formato compacto 65% inalámbrico con respuesta rápida y teclas suaves para escritorio limpio.',
        puntos: [
            'Distribución compacta 65% que libera espacio en el escritorio.',
            'Conexión inalámbrica sin cables molestos.',
            'Teclas suaves y respuesta ágil para escribir o jugar.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Blanco Glacial', 'Azul Nexora'],
        colorSelectId: 'color-k65',
        cantSelectId: 'cant-k65'
    },
    'Nexora Tactile Pro': {
        precio: 64000,
        descripcion: 'Teclado táctil pensado para programar, escribir largo rato y jugar con excelente respuesta.',
        puntos: [
            'Feedback táctil claro y preciso en cada pulsación.',
            'Estructura firme para uso intensivo diario.',
            'Ideal para estudio, programación y gaming.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Gris Grafito'],
        colorSelectId: 'color-ktact',
        cantSelectId: 'cant-ktact'
    },
    'Nexora Slim Desk': {
        precio: 39000,
        descripcion: 'Perfil bajo, batería duradera y conexión inalámbrica estable para oficina o estudio.',
        puntos: [
            'Perfil delgado y moderno para setups minimalistas.',
            'Batería de larga duración.',
            'Conexión estable sin cortes.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Blanco Glacial', 'Plata'],
        colorSelectId: 'color-kslim',
        cantSelectId: 'cant-kslim'
    },
    'Nexora Glide Air': {
        precio: 24000,
        descripcion: 'Mouse inalámbrico liviano, de deslizamiento suave y click silencioso para uso diario.',
        puntos: [
            'Peso liviano para moverlo sin esfuerzo.',
            'Clicks silenciosos ideales para lugares compartidos.',
            'Deslizamiento parejo en distintas superficies.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Blanco Glacial', 'Azul Nexora'],
        colorSelectId: 'color-mair',
        cantSelectId: 'cant-mair'
    },
    'Nexora Ergo Flow': {
        precio: 32000,
        descripcion: 'Diseño ergonómico que acompaña la postura de la mano en jornadas largas.',
        puntos: [
            'Curvatura ergonómica para reducir tensión en la muñeca.',
            'Agarre cómodo en sesiones prolongadas.',
            'Conexión inalámbrica práctica y confiable.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Gris Grafito'],
        colorSelectId: 'color-mergo',
        cantSelectId: 'cant-mergo'
    },
    'Nexora Pulse DPI': {
        precio: 37000,
        descripcion: 'Sensor preciso y agarre firme para apuntar y desplazarte con control.',
        puntos: [
            'Sensor de alta precisión para movimientos exactos.',
            'Laterales con buen agarre.',
            'Respuesta rápida para trabajo y juego.'
        ],
        entrega: 'Coordinación de envío o retiro rápido en San Luis y envíos a todo el país.',
        fotos: [
            'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=900&q=80',
            'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=80'
        ],
        colores: ['Negro Mate', 'Azul Nexora'],
        colorSelectId: 'color-mpulse',
        cantSelectId: 'cant-mpulse'
    }
};

function leerCarrito() {
    try {
        const raw = localStorage.getItem(NEXORA_CLAVE);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function guardarCarrito(items) {
    try {
        localStorage.setItem(NEXORA_CLAVE, JSON.stringify(items));
    } catch (e) {}
}

window.agregarCarrito = function (nombre, precio, colorId, cantId) {
    const elColor = colorId ? document.getElementById(colorId) : null;
    const elCant = cantId ? document.getElementById(cantId) : null;

    const color = elColor ? elColor.value : 'Estándar';
    const cantidad = elCant ? Math.max(1, parseInt(elCant.value, 10) || 1) : 1;

    const items = leerCarrito();
    const existente = items.find(
        (item) => item.nombre === nombre && item.color === color && Number(item.precio) === Number(precio)
    );

    if (existente) {
        existente.cantidad += cantidad;
    } else {
        items.push({
            nombre: String(nombre),
            precio: Number(precio) || 0,
            color: String(color),
            cantidad
        });
    }

    guardarCarrito(items);
    renderCarrito();
};

window.quitarItem = function (index) {
    const items = leerCarrito();
    if (index >= 0 && index < items.length) {
        items.splice(index, 1);
        guardarCarrito(items);
        renderCarrito();
    }
};

window.finalizarCompra = function () {
    const msg = document.getElementById('compra-msg');
    const items = leerCarrito();
    if (!msg) return;

    if (items.length === 0) {
        msg.textContent = 'Agregá al menos un producto antes de comprar.';
        return;
    }

    const medioEl = document.getElementById('medio-pago');
    const medio = medioEl ? medioEl.value : 'Transferencia bancaria';
    const resumen = items.map((i) => `${i.cantidad}x ${i.nombre} (${i.color})`).join(', ');
    const textoWhatsApp = encodeURIComponent(
        `Hola NEXORA! Quiero comprar: ${resumen}. Medio de pago: ${medio}.`
    );

    msg.innerHTML = `Pedido listo con <strong>${medio}</strong>. <a href="https://wa.me/542664856038?text=${textoWhatsApp}" target="_blank" style="color:#168cff; text-decoration:underline;">Enviar pedido por WhatsApp</a>`;
};

window.renderCarrito = function () {
    const items = leerCarrito();
    const lista = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    const countEl = document.getElementById('cart-count');

    let total = 0;
    let totalUnidades = 0;

    items.forEach((item) => {
        const cant = Math.max(1, parseInt(item.cantidad, 10) || 1);
        const precio = Number(item.precio) || 0;
        total += precio * cant;
        totalUnidades += cant;
    });

    if (countEl) {
        countEl.textContent = totalUnidades;
    }

    if (totalEl) {
        totalEl.textContent = total.toLocaleString('es-AR');
    }

    if (lista) {
        lista.innerHTML = '';
        if (items.length === 0) {
            lista.innerHTML = '<li>Tu carrito está vacío.</li>';
        } else {
            items.forEach((item, index) => {
                const cant = Math.max(1, parseInt(item.cantidad, 10) || 1);
                const precio = Number(item.precio) || 0;
                const subtotal = precio * cant;

                const li = document.createElement('li');
                li.style.marginBottom = '8px';
                li.innerHTML = `${cant}x <strong>${item.nombre}</strong> (${item.color}) - $${subtotal.toLocaleString('es-AR')} <button type="button" onclick="quitarItem(${index})" style="margin-left:8px; padding:2px 8px; cursor:pointer;">X</button>`;
                lista.appendChild(li);
            });
        }
    }
};

// --- FICHA DETALLADA ESTILO MARKETPLACE ---
let productoModalActual = null;
let fotosModalActual = [];
let indiceFotoActual = 0;

function asegurarModalProducto() {
    if (document.getElementById('nexora-modal-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'nexora-modal-overlay';
    overlay.style.cssText = 'display:none; position:fixed; inset:0; background:rgba(0,0,0,0.85); z-index:2000; align-items:center; justify-content:center; padding:16px; overflow-y:auto;';

    overlay.innerHTML = `
        <div id="nexora-modal-box" style="background:#0e1421; border:1px solid rgba(22,140,255,0.45); border-radius:14px; max-width:980px; width:100%; padding:24px; color:#fff; position:relative; text-align:left; max-height:92vh; overflow-y:auto; box-shadow:0 0 40px rgba(0,119,255,0.25);">
            <button id="nexora-modal-close" type="button" style="position:absolute; top:14px; right:14px; background:#05070d; color:#fff; border:1px solid #168cff; border-radius:6px; padding:6px 12px; cursor:pointer; font-weight:bold;">✕</button>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:22px; align-items:start; margin-top:8px;">
                <div style="display:flex; gap:12px; align-items:flex-start;">
                    <div id="modal-thumbs-col" style="display:flex; flex-direction:column; gap:8px; width:64px; flex-shrink:0;"></div>
                    <div style="flex:1; background:#05070d; border:1px solid rgba(22,140,255,0.25); border-radius:10px; padding:14px; position:relative; display:flex; align-items:center; justify-content:center; min-height:290px;">
                        <img id="modal-main-img" src="" alt="" style="max-width:100%; max-height:320px; object-fit:contain; border-radius:8px; display:block;">
                        <span id="modal-media-contador" style="position:absolute; bottom:10px; left:12px; background:rgba(8,11,19,0.88); color:#aab5c5; font-size:12px; padding:3px 9px; border-radius:999px; border:1px solid rgba(22,140,255,0.3);"></span>
                    </div>
                </div>

                <div style="display:flex; flex-direction:column; gap:14px;">
                    <span style="font-size:11px; letter-spacing:2px; color:#168cff; text-transform:uppercase;">Nuevo · Disponible en NEXORA</span>
                    <h3 id="modal-prod-titulo" style="color:#ffffff; font-size:22px; line-height:1.25; margin:0;"></h3>
                    <div id="modal-prod-precio" style="font-size:28px; font-weight:bold; color:#168cff;"></div>

                    <div>
                        <label for="modal-prod-color" style="display:block; font-size:13px; color:#aab5c5; margin-bottom:6px;">Color:</label>
                        <select id="modal-prod-color" style="width:100%; padding:10px 12px; border-radius:6px; border:1px solid #168cff; background:#05070d; color:#fff;"></select>
                    </div>

                    <div style="background:#080b13; border:1px solid rgba(22,140,255,0.25); border-radius:10px; padding:14px; display:flex; flex-direction:column; gap:11px;">
                        <p id="modal-prod-entrega" style="margin:0; font-size:13px; color:#aab5c5; line-height:1.45;"></p>
                        <div style="font-size:14px; font-weight:bold; color:#ffffff;">Stock disponible</div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <label for="modal-prod-cant" style="font-size:13px; color:#aab5c5;">Cantidad:</label>
                            <input id="modal-prod-cant" type="number" min="1" max="20" value="1" style="width:76px; padding:8px 10px; border-radius:6px; border:1px solid #168cff; background:#05070d; color:#fff;">
                        </div>
                        <button id="modal-prod-comprar-ya" type="button" style="width:100%; padding:12px 16px; background:#087cff; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold; font-size:14px;">Comprar ahora</button>
                        <button id="modal-prod-add" type="button" style="width:100%; padding:11px 16px; background:rgba(22,140,255,0.14); color:#168cff; border:1px solid #168cff; border-radius:6px; cursor:pointer; font-weight:bold; font-size:14px;">Agregar al carrito</button>
                        <span id="modal-prod-aviso" style="color:#168cff; font-size:13px; min-height:18px;"></span>
                    </div>

                    <div style="background:#080b13; border:1px solid rgba(22,140,255,0.18); border-radius:10px; padding:14px;">
                        <h4 style="margin:0 0 8px 0; font-size:15px; color:#ffffff;">Lo que tenés que saber de este producto</h4>
                        <p id="modal-prod-desc" style="color:#aab5c5; font-size:13px; margin:0 0 10px 0; line-height:1.5;"></p>
                        <ul id="modal-prod-puntos" style="margin:0; padding-left:18px; color:#dce4f0; font-size:13px; line-height:1.6;"></ul>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    const imgMain = document.getElementById('modal-main-img');
    imgMain.addEventListener('error', () => {
        if (imgMain.src !== FOTO_RESPALDO) {
            imgMain.src = FOTO_RESPALDO;
        }
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target.id === 'nexora-modal-close') {
            cerrarModalProducto();
        }
    });

    function sumarDesdeModal() {
        if (!productoModalActual) return null;
        const { nombre, info } = productoModalActual;
        const color = document.getElementById('modal-prod-color').value;
        const cant = Math.max(1, parseInt(document.getElementById('modal-prod-cant').value, 10) || 1);

        const items = leerCarrito();
        const existente = items.find(
            (item) => item.nombre === nombre && item.color === color && Number(item.precio) === Number(info.precio)
        );
        if (existente) {
            existente.cantidad += cant;
        } else {
            items.push({
                nombre,
                precio: info.precio,
                color,
                cantidad: cant
            });
        }
        guardarCarrito(items);
        renderCarrito();
        return { cant, nombre, color };
    }

    document.getElementById('modal-prod-add').addEventListener('click', () => {
        const res = sumarDesdeModal();
        if (!res) return;
        const aviso = document.getElementById('modal-prod-aviso');
        aviso.textContent = `Agregaste ${res.cant}x ${res.nombre} (${res.color}) al carrito.`;
    });

    document.getElementById('modal-prod-comprar-ya').addEventListener('click', () => {
        const res = sumarDesdeModal();
        if (!res) return;
        cerrarModalProducto();
        const seccionCarrito = document.getElementById('carrito');
        if (seccionCarrito) {
            seccionCarrito.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

function seleccionarFotoModal(idx) {
    if (!fotosModalActual.length) return;
    indiceFotoActual = Math.max(0, Math.min(idx, fotosModalActual.length - 1));
    const url = fotosModalActual[indiceFotoActual] || FOTO_RESPALDO;

    const imgEl = document.getElementById('modal-main-img');
    const contadorEl = document.getElementById('modal-media-contador');

    imgEl.src = url;
    if (contadorEl) {
        contadorEl.textContent = `${indiceFotoActual + 1} / ${fotosModalActual.length}`;
    }

    document.querySelectorAll('.nexora-thumb-btn').forEach((btn, i) => {
        btn.style.borderColor = i === indiceFotoActual ? '#168cff' : 'rgba(22,140,255,0.22)';
    });
}

window.abrirDetalleProducto = function (nombre) {
    const info = DETALLE_PRODUCTOS[nombre];
    if (!info) return;

    asegurarModalProducto();
    productoModalActual = { nombre, info };

    document.getElementById('modal-prod-titulo').textContent = nombre;
    document.getElementById('modal-prod-precio').textContent = `$${Number(info.precio).toLocaleString('es-AR')}`;
    document.getElementById('modal-prod-desc').textContent = info.descripcion;
    document.getElementById('modal-prod-entrega').textContent = info.entrega || '';
    document.getElementById('modal-prod-aviso').textContent = '';

    const puntosUl = document.getElementById('modal-prod-puntos');
    puntosUl.innerHTML = '';
    (info.puntos || []).forEach((p) => {
        const li = document.createElement('li');
        li.textContent = p;
        puntosUl.appendChild(li);
    });

    fotosModalActual = (info.fotos && info.fotos.length) ? info.fotos : [FOTO_RESPALDO];
    const thumbsCol = document.getElementById('modal-thumbs-col');
    thumbsCol.innerHTML = '';

    fotosModalActual.forEach((url, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nexora-thumb-btn';
        btn.style.cssText = 'width:58px; height:58px; padding:2px; border-radius:8px; border:2px solid rgba(22,140,255,0.22); background:#05070d; cursor:pointer; overflow:hidden; display:flex; align-items:center; justify-content:center;';

        const imgThumb = document.createElement('img');
        imgThumb.src = url || FOTO_RESPALDO;
        imgThumb.alt = '';
        imgThumb.style.cssText = 'width:100%; height:100%; object-fit:cover; border-radius:5px;';
        imgThumb.addEventListener('error', () => {
            if (imgThumb.src !== FOTO_RESPALDO) {
                imgThumb.src = FOTO_RESPALDO;
            }
        });

        btn.appendChild(imgThumb);
        btn.addEventListener('click', () => seleccionarFotoModal(idx));
        thumbsCol.appendChild(btn);
    });

    seleccionarFotoModal(0);

    const colorSelect = document.getElementById('modal-prod-color');
    colorSelect.innerHTML = '';
    (info.colores || ['Negro Mate']).forEach((col) => {
        const opt = document.createElement('option');
        opt.value = col;
        opt.textContent = col;
        colorSelect.appendChild(opt);
    });
    if (info.colorSelectId && document.getElementById(info.colorSelectId)) {
        colorSelect.value = document.getElementById(info.colorSelectId).value;
    }

    const cantInput = document.getElementById('modal-prod-cant');
    if (info.cantSelectId && document.getElementById(info.cantSelectId)) {
        cantInput.value = document.getElementById(info.cantSelectId).value || 1;
    } else {
        cantInput.value = 1;
    }

    document.getElementById('nexora-modal-overlay').style.display = 'flex';
};

window.cerrarModalProducto = function () {
    const overlay = document.getElementById('nexora-modal-overlay');
    if (overlay) overlay.style.display = 'none';
};

function habilitarClicEnTarjetas() {
    document.querySelectorAll('.product-card').forEach((card) => {
        const h3 = card.querySelector('h3');
        if (!h3) return;
        const nombre = h3.textContent.trim();
        if (!DETALLE_PRODUCTOS[nombre]) return;

        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
            if (e.target.closest('select, input, button, a, video')) return;
            abrirDetalleProducto(nombre);
        });

        const btnBuy = card.querySelector('.btn-buy');
        if (btnBuy && !card.querySelector('.btn-detalle-prod') && btnBuy.parentNode) {
            const btnDetalle = document.createElement('button');
            btnDetalle.type = 'button';
            btnDetalle.className = 'btn-detalle-prod';
            btnDetalle.textContent = 'Ver detalle';
            btnDetalle.style.cssText = 'margin-top:8px; margin-left:8px; padding:10px 14px; background:transparent; color:#168cff; border:1px solid #168cff; border-radius:6px; cursor:pointer; font-weight:bold;';
            btnDetalle.addEventListener('click', (e) => {
                e.stopPropagation();
                abrirDetalleProducto(nombre);
            });
            btnBuy.parentNode.insertBefore(btnDetalle, btnBuy.nextSibling);
        }
    });
}

// --- CAJA DE RESEÑAS REALES ---
function leerResenas() {
    try {
        const raw = localStorage.getItem(NEXORA_RESENAS_CLAVE);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

function guardarResenas(lista) {
    try {
        localStorage.setItem(NEXORA_RESENAS_CLAVE, JSON.stringify(lista));
    } catch (e) {}
}

window.borrarResena = function (index) {
    const resenas = leerResenas();
    if (index >= 0 && index < resenas.length) {
        resenas.splice(index, 1);
        guardarResenas(resenas);
        renderResenas();
    }
};

function estrellasTexto(n) {
    const cant = Math.min(5, Math.max(1, parseInt(n, 10) || 5));
    return '★'.repeat(cant) + '☆'.repeat(5 - cant);
}

window.renderResenas = function () {
    const contenedor = document.getElementById('lista-resenas-reales');
    if (!contenedor) return;

    const resenas = leerResenas();
    contenedor.innerHTML = '';

    if (resenas.length === 0) {
        contenedor.innerHTML = '<p style="color:#aab5c5; font-size:14px;">Todavía no hay reseñas. ¡Dejá el primer comentario!</p>';
        return;
    }

    resenas.forEach((r, idx) => {
        const card = document.createElement('div');
        card.className = 'review-card';
        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <strong>${r.nombre}</strong>
                <span style="color:#168cff;">${estrellasTexto(r.estrellas)}</span>
            </div>
            <p style="margin-top:8px; font-size:14px; color:#dce4f0;">${r.comentario}</p>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                <small style="color:#65738a;">${r.fecha || ''}</small>
                <button type="button" onclick="borrarResena(${idx})" style="background:none; border:1px solid rgba(255,255,255,0.2); color:#aab5c5; border-radius:4px; padding:2px 7px; font-size:11px; cursor:pointer;">Borrar</button>
            </div>
        `;
        contenedor.appendChild(card);
    });
};

function configurarFormularioResenas() {
    const form = document.getElementById('form-resena-real');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nombreInput = document.getElementById('resena-nombre');
        const estInput = document.getElementById('resena-estrellas');
        const comInput = document.getElementById('resena-comentario');

        const nombre = (nombreInput.value || '').trim() || 'Cliente';
        const estrellas = estInput ? estInput.value : '5';
        const comentario = (comInput.value || '').trim();

        if (!comentario) return;

        const resenas = leerResenas();
        resenas.unshift({
            nombre,
            estrellas,
            comentario,
            fecha: new Date().toLocaleDateString('es-AR')
        });
        guardarResenas(resenas);

        nombreInput.value = '';
        comInput.value = '';
        renderResenas();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderCarrito();
    habilitarClicEnTarjetas();
    configurarFormularioResenas();
    renderResenas();
});