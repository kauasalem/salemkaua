// EXEMPLOS
const DATA = {
  timeline: JSON.parse(localStorage.getItem('timeline')) || [
   {title:'Nos conhecemos',date:'2024-12-08',img:'',text:'Foi naquele dia especial...'},
   {title:'Primeiro encontro',date:'2024-12-22',img:'',text:'Nosso primeiro encontro foi inesquecível.'},
   {title:'Começamos a namorar',date:'2025-06-12',img:'',text:'O dia que decidimos ficar juntos oficialmente.'}
  ]
};

// Configuração do Firebase
const firebaseConfig = {
  apiKey: "AIzaSyCQ4v4N7cl1zvJCipG-eI7WWc-WyPc_tos",
  authDomain: "nosso-site-web.firebaseapp.com",
  projectId: "nosso-site-web",
  storageBucket: "nosso-site-web.firebasestorage.app",
  messagingSenderId: "223312040096",
  appId: "1:223312040096:web:d1c482649e44c4087939c5",
  measurementId: "G-FHDT1FGC5S"
};

// Inicializar Firebase e IMGbb
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const IMGBB_API_KEY = '4cc0bb2a300ffd1f333ad427fc189800';

// Datas importantes
const dataQueSeConheceram = '2024-12-08';
const dataInicioNamoro = '2025-06-11';

// Referências às coleções
const qualidadesCollection = db.collection("qualidades");
const futuroCollection = db.collection("futuro");

// Elementos DOM
const novaQualidadeInput = document.getElementById("nova-qualidade");
const adicionarQualidadeBtn = document.getElementById("adicionar-qualidade");
const qualidadesContainer = document.getElementById("qualidades-container");

const novoPlanoInput = document.getElementById("novo-plano");
const adicionarPlanoBtn = document.getElementById("adicionar-plano");
const planosContainer = document.getElementById("planos-container");

// Função para adicionar uma qualidade
adicionarQualidadeBtn.addEventListener("click", () => {
    const texto = novaQualidadeInput.value.trim();
    if (texto) {
        adicionarQualidade(texto);
        novaQualidadeInput.value = "";
    }
});

// Permitir adicionar com Enter
novaQualidadeInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        adicionarQualidadeBtn.click();
    }
});

// Função para adicionar um plano futuro
adicionarPlanoBtn.addEventListener("click", () => {
    const texto = novoPlanoInput.value.trim();
    if (texto) {
        adicionarPlano(texto);
        novoPlanoInput.value = "";
    }
});

// Permitir adicionar com Enter
novoPlanoInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        adicionarPlanoBtn.click();
    }
});

// Função para adicionar qualidade ao Firebase
function adicionarQualidade(texto) {
    qualidadesCollection.add({
        texto: texto,
        data: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        console.log("Qualidade adicionada com sucesso!");
    })
    .catch((error) => {
        console.error("Erro ao adicionar qualidade: ", error);
    });
}

// Função para adicionar plano ao Firebase
function adicionarPlano(texto) {
    futuroCollection.add({
        texto: texto,
        data: firebase.firestore.FieldValue.serverTimestamp()
    })
    .then(() => {
        console.log("Plano adicionado com sucesso!");
    })
    .catch((error) => {
        console.error("Erro ao adicionar plano: ", error);
    });
}

// Função para renderizar qualidades
function renderizarQualidades() {
    qualidadesCollection.orderBy("data", "desc").onSnapshot((snapshot) => {
        qualidadesContainer.innerHTML = "";
        snapshot.forEach((doc) => {
            const qualidade = doc.data();
            const qualidadeElement = document.createElement("div");
            qualidadeElement.className = "qualidade-item";
            qualidadeElement.innerHTML = `
                <span>${qualidade.texto}</span>
                <button class="remover" data-id="${doc.id}">×</button>
            `;
            qualidadesContainer.appendChild(qualidadeElement);
        });
        
        // Adicionar event listeners para os botões de remover
        document.querySelectorAll(".qualidade-item .remover").forEach(button => {
            button.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                removerQualidade(id);
            });
        });
    });
}

// Função para renderizar planos futuros
function renderizarPlanos() {
    futuroCollection.orderBy("data", "desc").onSnapshot((snapshot) => {
        planosContainer.innerHTML = "";
        snapshot.forEach((doc) => {
            const plano = doc.data();
            const planoElement = document.createElement("div");
            planoElement.className = "plano-item";
            planoElement.innerHTML = `
                <span>${plano.texto}</span>
                <button class="remover" data-id="${doc.id}">×</button>
            `;
            planosContainer.appendChild(planoElement);
        });
        
        // Adicionar event listeners para os botões de remover
        document.querySelectorAll(".plano-item .remover").forEach(button => {
            button.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                removerPlano(id);
            });
        });
    });
}

// Função para remover qualidade
function removerQualidade(id) {
    qualidadesCollection.doc(id).delete()
    .then(() => {
        console.log("Qualidade removida com sucesso!");
    })
    .catch((error) => {
        console.error("Erro ao remover qualidade: ", error);
    });
}

// Função para remover plano
function removerPlano(id) {
    futuroCollection.doc(id).delete()
    .then(() => {
        console.log("Plano removido com sucesso!");
    })
    .catch((error) => {
        console.error("Erro ao remover plano: ", error);
    });
}

// Função simples para calcular dias
function calcularDias(data) {
    const hoje = new Date();
    const dataPassada = new Date(data);
    
    const diferencaMs = hoje - dataPassada;
    const dias = Math.floor(diferencaMs / (1000 * 60 * 60 * 24));
    
    return dias;
}

//Função para abrir modal
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');

document.getElementById('closeModal').onclick = ()=>{
  modal.style.display='none';
}

function openModal(html){
  modalContent.innerHTML = html;
  modal.style.display='flex';
}

modal.addEventListener('click',e=>{
  if(e.target===modal) modal.style.display='none';
});

// Função para abrir modal de adição de evento
function openAddEventModal(editingEvent = null) {
    const isEditing = editingEvent !== null;
    
    const modalHTML = `
        <div class="add-event-modal">
            <h2>${isEditing ? 'Editar' : 'Adicionar Novo'} Momento</h2>
            
            <div class="form-group">
                <label for="event-title">Título do Momento</label>
                <input type="text" id="event-title" placeholder="Ex: Nosso primeiro encontro" value="${isEditing ? editingEvent.title : ''}">
            </div>
            
            <div class="form-group">
                <label for="event-date">Data</label>
                <input type="date" id="event-date" value="${isEditing ? editingEvent.date : ''}">
            </div>
            
            <!-- SEÇÃO ATUALIZADA: MAPA E LOCALIZAÇÃO -->
            <div class="form-group">
                <label for="event-location">Local do Momento</label>
                
                <!-- Campo para nome personalizado do local -->
                <div class="form-group" style="margin-bottom: 15px;">
                    <label for="event-location-name" style="font-size: 0.9em; color: var(--muted);">Nome do Local</label>
                    <input type="text" id="event-location-name" placeholder="Ex: Nosso restaurante favorito, Parque do Ibirapuera..." value="${isEditing && editingEvent.location ? editingEvent.location.name : ''}">
                    <small style="color: var(--muted);">Dê um nome especial para este lugar</small>
                </div>
                
                <!-- Busca do endereço -->
                <div class="location-search">
                    <input type="text" id="event-location-search" placeholder="Digite o endereço para buscar no mapa..." value="${isEditing && editingEvent.location ? editingEvent.location.address : ''}">
                    <button type="button" id="search-location" class="btn-location">Buscar</button>
                </div>
                
                <!-- Mapa -->
                <div class="map-container">
                    <div id="map"></div>
                </div>
                
                <!-- Informações da localização -->
                <div class="location-coordinates" id="location-coordinates">
                    Coordenadas: ${isEditing && editingEvent.location && editingEvent.location.lat ? `${editingEvent.location.lat}, ${editingEvent.location.lng}` : 'Não selecionado'}
                </div>
                <div id="location-address" style="font-size: 0.85em; color: var(--muted); margin-top: 5px;">
                    Endereço: ${isEditing && editingEvent.location ? editingEvent.location.address : 'Não selecionado'}
                </div>
                
                <!-- Campos hidden atualizados -->
                <input type="hidden" id="event-location-lat" value="${isEditing && editingEvent.location ? editingEvent.location.lat : ''}">
                <input type="hidden" id="event-location-lng" value="${isEditing && editingEvent.location ? editingEvent.location.lng : ''}">
                <input type="hidden" id="event-location-address" value="${isEditing && editingEvent.location ? editingEvent.location.address : ''}">
            </div>
            
            <div class="form-group">
                <label for="event-image">Imagem do Momento (opcional)</label>
                <div class="image-upload-container">
                    <input type="file" id="event-image" accept="image/*" style="display: none;">
                    <div class="image-upload-area" id="image-upload-area">
                        <div class="upload-placeholder" style="${isEditing && editingEvent.img ? 'display: none;' : ''}">
                            <p>Clique para selecionar uma imagem</p>
                            <small>Formatos: JPG, PNG, GIF</small>
                        </div>
                        <img id="image-preview" src="${isEditing && editingEvent.img ? editingEvent.img : ''}" style="${isEditing && editingEvent.img ? 'display: block;' : 'display: none;'} max-height: 150px; border-radius: 8px;">
                    </div>
                    <button type="button" id="remove-image" class="btn-remove" style="${isEditing && editingEvent.img ? 'display: block;' : 'display: none;'}">Remover Imagem</button>
                </div>
            </div>
            
            <div class="form-group">
                <label for="event-text">Descrição do Momento</label>
                <textarea id="event-text" placeholder="Descreva este momento especial..." rows="4">${isEditing ? editingEvent.text : ''}</textarea>
            </div>
            
            <div class="modal-buttons">
                ${isEditing ? `<button type="button" id="delete-event" class="btn-danger">Excluir Momento</button>` : ''}
                <button type="button" id="cancel-add-event" class="btn-secondary">Cancelar</button>
                <button type="button" id="preview-event" class="btn-primary">${isEditing ? 'Atualizar' : 'Visualizar'}</button>
            </div>
        </div>
    `;
    
    openModal(modalHTML);
    
    // Configurar eventos do upload de imagem
    setupImageUpload();
    
    // CONFIGURAR O MAPA
    setupMap(isEditing ? editingEvent.location : null);
    
    // Configurar eventos dos botões
    document.getElementById('cancel-add-event').onclick = () => {
        modal.style.display = 'none';
    };
    
    if (isEditing) {
        document.getElementById('delete-event').onclick = () => {
            deleteEvent(editingEvent);
        };
    }
    
    document.getElementById('preview-event').onclick = () => {
        previewEvent(isEditing ? editingEvent.id : null);
    };
}

// Função para configurar o upload de imagem
function setupImageUpload() {
    const fileInput = document.getElementById('event-image');
    const uploadArea = document.getElementById('image-upload-area');
    const imagePreview = document.getElementById('image-preview');
    const removeButton = document.getElementById('remove-image');
    const uploadPlaceholder = uploadArea.querySelector('.upload-placeholder');
    
    // Clique na área de upload
    uploadArea.addEventListener('click', () => {
        fileInput.click();
    });
    
    // Arrastar e soltar
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('drag-over');
        
        if (e.dataTransfer.files.length > 0) {
            const file = e.dataTransfer.files[0];
            if (file.type.startsWith('image/')) {
                handleImageSelection(file);
            } else {
                // alert('Por favor, selecione apenas arquivos de imagem.');
                Swal.fire({
                    title: 'Atenção!',
                    text: 'Por favor, selecione apenas arquivos de imagem.',
                    icon: 'warning',
                    confirmButtonText: 'OK',
                    customClass: {
                        confirmButton: 'custom-confirm-button'
                    },
                    color: '#ffff',
                    background: '#050911ff',
                    buttonsStyling: false
                });
            }
        }
    });
    
    // Alteração no input de arquivo
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleImageSelection(e.target.files[0]);
        }
    });
    
    // Remover imagem
    removeButton.addEventListener('click', (e) => {
        e.stopPropagation();
        resetImageUpload();
    });
    
    function handleImageSelection(file) {
        if (!file.type.startsWith('image/')) {
            // alert('Por favor, selecione apenas arquivos de imagem.');
            Swal.fire({
                title: 'Atenção!',
                text: 'Por favor, selecione apenas arquivos de imagem.',
                icon: 'warning',
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'custom-confirm-button'
                },
                color: '#ffff',
                background: '#050911ff',
                buttonsStyling: false
            });

            return;
        }
        
        // Verificar tamanho do arquivo (máximo 5MB)
        if (file.size > 10 * 1024 * 1024) {
            // alert('A imagem deve ter no máximo 5MB.');
            Swal.fire({
                title: 'Atenção!',
                text: 'A imagem deve ter no máximo 10MB.',
                icon: 'warning',
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'custom-confirm-button'
                },
                color: '#ffff',
                background: '#050911ff',
                buttonsStyling: false
            });
            return;
        }
        
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadPlaceholder.style.display = 'none';
            removeButton.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
    
    function resetImageUpload() {
        fileInput.value = '';
        imagePreview.style.display = 'none';
        imagePreview.src = '';
        uploadPlaceholder.style.display = 'block';
        removeButton.style.display = 'none';
    }
}

// Função para visualizar o evento antes de salvar
function previewEvent(eventId = null) {
    const isEditing = eventId !== null;
    
    const title = document.getElementById('event-title').value;
    const date = document.getElementById('event-date').value;
    const imagePreview = document.getElementById('image-preview');
    const text = document.getElementById('event-text').value;
    const locationName = document.getElementById('event-location-name').value;
    const locationAddress = document.getElementById('event-location-address').value;
    const locationLat = document.getElementById('event-location-lat').value;
    const locationLng = document.getElementById('event-location-lng').value;
    
    if (!title || !date) {
        Swal.fire({
            title: 'Atenção!',
            text: 'Preencha pelo menos o título e a data do momento!',
            icon: 'warning',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });

        return;
    }
    
    const imageSrc = imagePreview.style.display !== 'none' ? imagePreview.src : '';
    
    const previewHTML = `
        <div class="event-preview">
            <h2>${isEditing ? 'Editar' : 'O Nosso'} Momento</h2>
            
            <div class="preview-content">
                <div class="preview-image">
                    ${imageSrc ? 
                        `<img src="${imageSrc}">` : 
                        `<div style="font-size: 54px; opacity: 0.12;">❤️</div>`
                    }
                </div>
                
                <h3 style="margin: 10px 0; color: var(--text);">${title} — ${date}</h3>
                
                ${locationName ? `
                    <div style="margin: 10px 0; padding: 12px; background: var(--card-bg); border-radius: 8px; border-left: 4px solid var(--accent);">
                        <div style="margin-bottom: 5px;">
                            <strong>📍 ${locationName}</strong>
                        </div>
                    </div>
                ` : ''}
                
                ${locationLat && locationLng ? `
                    <div style="margin: 15px 0;">
                        <div style="font-size: 0.9em; color: var(--muted); margin-bottom: 8px;">Localização no mapa:</div>
                        <div id="preview-map" style="height: 150px; border-radius: 8px; overflow: hidden;"></div>
                    </div>
                ` : ''}
                
                <p style="color: var(--muted); line-height: 1.5; margin-top: 15px;">${text || 'Sem descrição...'}</p>
            </div>
            
            <div class="preview-buttons">
                <button type="button" id="back-to-edit" class="btn-secondary">Voltar para Editar</button>
                <button type="button" id="confirm-event" class="btn-primary">${isEditing ? 'Atualizar' : 'Confirmar'} Momento</button>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = previewHTML;
    
    // Inicializar o mapa no preview se tiver coordenadas
    if (locationLat && locationLng) {
        setTimeout(() => {
            initPreviewMap(locationLat, locationLng, locationName);
        }, 100);
    }
    
    document.getElementById('back-to-edit').onclick = () => {
        // Fechar o modal atual
        modal.style.display = 'none';
        
        // Reabrir o modal de adição com os valores preenchidos
        setTimeout(() => {
            const eventData = {
                id: eventId,
                title: title,
                date: date,
                img: imageSrc,
                text: text,
                location: {
                    name: locationName,
                    address: locationAddress,
                    lat: locationLat,
                    lng: locationLng
                }
            };
            
            openAddEventModal(isEditing ? eventData : null);
        }, 50);
    };
    
    document.getElementById('confirm-event').onclick = async () => {
        const eventData = {
            title: title,
            date: date,
            img: imageSrc,
            text: text,
            location: {
                name: locationName,
                address: locationAddress,
                lat: locationLat,
                lng: locationLng
            }
        };

        try {
            // Mostrar loading
            const confirmButton = document.getElementById('confirm-event');
            const originalText = confirmButton.textContent;
            confirmButton.textContent = isEditing ? 'Atualizando...' : 'Salvando...';
            confirmButton.disabled = true;
            
            if (isEditing) {
                // Atualizar no Firebase
                await updateMomentInFirebase(eventId, eventData);
            } else {
                // Salvar no Firebase
                await saveMomentToFirebase(eventData);
            }
            
            // Recarregar a timeline
            await loadTimelineFromFirebase();
            
            // alert(`Momento ${isEditing ? 'atualizado' : 'salvo'} com sucesso!`);
            Swal.fire({
                title: 'Sucesso!',
                text: `Momento ${isEditing ? 'atualizado' : 'salvo'} com sucesso.`,
                icon: 'success',
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'custom-confirm-button'
                },
                color: '#ffff',
                background: '#050911ff',
                buttonsStyling: false
            });
            
            modal.style.display = 'none';
            
        } catch (error) {
            console.error(`Erro ao ${isEditing ? 'atualizar' : 'salvar'} momento:`, error);
            // alert(`Erro ao ${isEditing ? 'atualizar' : 'salvar'} momento. Tentando salvar localmente...`);
            Swal.fire({
                title: 'Erro!',
                text: `Erro ao ${isEditing ? 'atualizar' : 'salvar'} momento. Tente novamente mais tarde.`,
                icon: 'error',
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'custom-confirm-button'
                },
                color: '#ffff',
                background: '#050911ff',
                buttonsStyling: false
            });
            
            // Fallback: salvar localmente
            if (isEditing) {
                const index = DATA.timeline.findIndex(ev => ev.id === eventId);
                if (index !== -1) {
                    DATA.timeline[index] = { ...eventData, id: eventId };
                }
            } else {
                DATA.timeline.push(eventData);
            }
            localStorage.setItem('timeline', JSON.stringify(DATA.timeline));
            renderTimeline();
        }
    };
}

// Função para carregar mensagem do dia do arquivo JSON
async function carregarMensagemDoDia() {
    try {
        const response = await fetch('mensagens.json');
        
        if (!response.ok) {
            throw new Error('Erro ao carregar o arquivo JSON');
        }
        
        const mensagens = await response.json();
        const hoje = new Date();
        const dataHoje = hoje.toISOString().split('T')[0];
        
        const mensagemDeHoje = mensagens.find(item => item.data === dataHoje);
        const elementoMensagem = document.getElementById('mensagem-diaria');
        
        if (mensagemDeHoje) {
            elementoMensagem.textContent = mensagemDeHoje.mensagem;
        } else {
            elementoMensagem.textContent = "Te Amo";
        }
        
    } catch (error) {
        console.error('Erro:', error);
        document.getElementById('mensagem-diaria').textContent = "Te Amo";
    }
}

// Carregar timeline do Firebase
async function loadTimelineFromFirebase() {
    try {
        const snapshot = await db.collection('momentos').orderBy('date', 'desc').get();
        DATA.timeline = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        renderTimeline();
    } catch (error) {
        console.error('Erro ao carregar momentos:', error);
        // Fallback para localStorage
        const localData = JSON.parse(localStorage.getItem('timeline')) || [];
        DATA.timeline = localData;
        renderTimeline();
    }
}

// Salvar imagem no ImgBB
async function uploadImageToImgBB(imageFile) {
    if (!imageFile) return null;
    
    const formData = new FormData();
    formData.append('image', imageFile);
    
    try {
        const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        
        if (data.success) {
            return data.data.url;
        } else {
            throw new Error('Falha no upload da imagem');
        }
    } catch (error) {
        console.error('Erro ao fazer upload da imagem:', error);
        // Fallback: usar data URL (menos ideal)
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(imageFile);
        });
    }
}

// Salvar momento no Firebase
async function saveMomentToFirebase(momentData) {
    try {
        // Se tiver imagem, fazer upload primeiro
        let imageUrl = momentData.img;
        
        if (momentData.img && momentData.img.startsWith('data:')) {
            // Converter data URL para File
            const response = await fetch(momentData.img);
            const blob = await response.blob();
            const file = new File([blob], 'moment-image.jpg', { type: 'image/jpeg' });
            
            imageUrl = await uploadImageToImgBB(file);
        }
        
        // Preparar dados para Firebase
        const firebaseData = {
            title: momentData.title,
            date: momentData.date,
            text: momentData.text,
            img: imageUrl,
            location: momentData.location || null,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        // Salvar no Firebase
        const docRef = await db.collection('momentos').add(firebaseData);
        
        console.log('Momento salvo com ID:', docRef.id);
        return docRef.id;
        
    } catch (error) {
        console.error('Erro ao salvar no Firebase:', error);
        throw error;
    }
}

// Atualizar momento no Firebase
async function updateMomentInFirebase(eventId, momentData) {
    try {
        // Se tiver imagem nova, fazer upload primeiro
        let imageUrl = momentData.img;
        
        if (momentData.img && momentData.img.startsWith('data:')) {
            // Converter data URL para File
            const response = await fetch(momentData.img);
            const blob = await response.blob();
            const file = new File([blob], 'moment-image.jpg', { type: 'image/jpeg' });
            
            imageUrl = await uploadImageToImgBB(file);
        }
        
        // Preparar dados para Firebase
        const firebaseData = {
            title: momentData.title,
            date: momentData.date,
            text: momentData.text,
            img: imageUrl,
            location: momentData.location || null,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        // Atualizar no Firebase
        await db.collection('momentos').doc(eventId).update(firebaseData);
        
        console.log('Momento atualizado com ID:', eventId);
        return eventId;
        
    } catch (error) {
        console.error('Erro ao atualizar no Firebase:', error);
        throw error;
    }
}

// Excluir momento
async function deleteEvent(event) {
    // if (!confirm('Tem certeza que deseja excluir este momento? Esta ação não pode ser desfeita.')) {
    //     return;
    // }
    
    const result = await Swal.fire({
        title: 'Atenção!',
        text: 'Tem certeza que deseja excluir este momento? Esta ação não pode ser desfeita.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: {
            confirmButton: 'custom-confirm-button',
            cancelButton: 'swal-cancel-button'
        },
        color: '#ffff',
        background: '#050911ff',
        buttonsStyling: true, // Deixe como true
        reverseButtons: true
    });

    try {
        // Excluir do Firebase
        await db.collection('momentos').doc(event.id).delete();
        
        // Excluir do localStorage
        const localData = JSON.parse(localStorage.getItem('timeline')) || [];
        const updatedLocalData = localData.filter(ev => ev.id !== event.id);
        localStorage.setItem('timeline', JSON.stringify(updatedLocalData));
        
        // Recarregar timeline
        await loadTimelineFromFirebase();
        
        // alert('Momento excluído com sucesso!');
        Swal.fire({
            title: 'Sucesso!',
            text: 'Momento excluído com sucesso.',
            icon: 'success',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
        modal.style.display = 'none';
        
    } catch (error) {
        console.error('Erro ao excluir momento:', error);
        // alert('Erro ao excluir momento. Tentando excluir localmente...');
        Swal.fire({
            title: 'Erro!',
            text: 'Erro ao excluir momento. Tente novamente mais tarde.',
            icon: 'error',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
        
        // Fallback: excluir localmente
        const index = DATA.timeline.findIndex(ev => ev.id === event.id);
        if (index !== -1) {
            DATA.timeline.splice(index, 1);
            localStorage.setItem('timeline', JSON.stringify(DATA.timeline));
            renderTimeline();
        }
        
        modal.style.display = 'none';
    }
}

const timelineEl = document.getElementById('timeline');
function renderTimeline() {
    timelineEl.innerHTML = '';
    
    // Ordenar por data (mais recente primeiro)
    const sortedTimeline = [...DATA.timeline].sort((a, b) => 
        new Date(b.date) - new Date(a.date)
    );
    
    sortedTimeline.forEach((ev, i) => {
        const div = document.createElement('div');
        div.className = 'event';
        div.dataset.id = ev.id || i; // Usar ID do Firebase ou índice como fallback

        const img = document.createElement('div');
        img.style.height = '120px';
        img.style.display = 'flex';
        img.style.alignItems = 'center';
        img.style.justifyContent = 'center';
        img.style.borderRadius = '8px';
        img.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))';

        img.innerHTML = ev.img ? 
            `<img src="${ev.img}" style="max-height: 100%; max-width: 100%; border-radius: 8px; object-fit: cover;">` : 
            `<div style="font-size:54px;opacity:0.12">❤️</div>`;

        const h = document.createElement('h4');
        h.innerText = ev.title + ' — ' + ev.date;

        const p = document.createElement('p');
        p.innerText = ev.text;

        div.appendChild(img);
        div.appendChild(h);
        div.appendChild(p);

        div.addEventListener('click', () => {
            openEventModal(ev);
        });

        timelineEl.appendChild(div);
    });
}

// Função para abrir modal de evento com imagem e mapa
function openEventModal(event) {
    let modalContent = `
        <div class="event-modal">
            <h2>${event.title}</h2>
            <p style="color:var(--muted); margin-bottom: 20px;">${event.date}</p>
            
            <!-- IMAGEM DO MOMENTO -->
            ${event.img ? `
                <div style="margin-bottom: 20px; text-align: center;">
                    <img src="${event.img}" style="max-height: 300px; max-width: 100%; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                </div>
            ` : `
                <div style="height: 120px; display: flex; align-items: center; justify-content: center; border-radius: 8px; background: linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01)); margin-bottom: 20px;">
                    <div style="font-size: 54px; opacity: 0.12;">❤️</div>
                </div>
            `}
            
            <!-- LOCALIZAÇÃO -->
            ${event.location && event.location.name ? `
                <div style="margin: 20px 0; padding: 16px; background: var(--card-bg); border-radius: 8px; border-left: 4px solid var(--accent);">
                    <div style="margin-bottom: 8px;">
                        <strong style="font-size: 1.1em;">📍 ${event.location.name}</strong>
                    </div>
                </div>
            ` : ''}
            
            <!-- MAPA -->
            ${event.location && event.location.lat && event.location.lng ? `
                <div style="margin: 20px 0;">
                    <div style="font-size: 0.9em; color: var(--muted); margin-bottom: 10px;">Localização no mapa:</div>
                    <div id="event-detail-map" style="height: 200px; border-radius: 8px; overflow: hidden;"></div>
                </div>
            ` : ''}
            
            <!-- DESCRIÇÃO -->
            <div style="margin-top: 20px;">
                <h3 style="margin-bottom: 10px; color: var(--text);">Sobre este momento</h3>
                <p style="color: var(--muted); line-height: 1.6; font-size: 1em;">${event.text || 'Este momento especial não tem descrição...'}</p>
            </div>
            
            <div class="modal-buttons" style="margin-top: 30px; display: flex; gap: 10px; justify-content: center;">
                <button type="button" id="edit-event" class="btn-primary">Editar Momento</button>
                <button type="button" id="delete-event" class="btn-danger">Excluir Momento</button>
            </div>
        </div>
    `;
    
    openModal(modalContent);
    
    // Inicializar o mapa se tiver coordenadas
    if (event.location && event.location.lat && event.location.lng) {
        setTimeout(() => {
            initEventDetailMap(event.location.lat, event.location.lng, event.location.name);
        }, 100);
    }
    
    // Configurar eventos dos botões
    document.getElementById('edit-event').onclick = () => {
        modal.style.display = 'none';
        setTimeout(() => {
            openAddEventModal(event);
        }, 50);
    };
    
    document.getElementById('delete-event').onclick = () => {
        deleteEvent(event);
    };
    
    document.getElementById('close-event').onclick = () => {
        modal.style.display = 'none';
    };
}

// Função para inicializar o mapa nos detalhes do evento
function initEventDetailMap(lat, lng, locationName) {
    const eventMap = L.map('event-detail-map', {zoomControl: false}).setView([lat, lng], 15);
    
    // Usar um estilo mais clean
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(eventMap);
    
    // Adicionar marcador personalizado
    const eventMarker = L.marker([lat, lng]).addTo(eventMap);
    
    // Adicionar popup com o nome do local
    if (locationName) {
        eventMarker.bindPopup(`<strong>📍 ${locationName}</strong>`).openPopup();
    }
    
    // Ajustar o viewport do mapa
    eventMap.invalidateSize();
}

// Funções e variáveis para o mapa e localização
let map;
let marker;
let currentLocation = { lat: -23.5505, lng: -46.6333 };

function setupMap(initialLocation = null) {
    // Inicializar o mapa com coordenadas padrão
    let initialCoords;
    
    if (initialLocation && initialLocation.lat && initialLocation.lng) {
        // Garantir que as coordenadas sejam números
        const lat = typeof initialLocation.lat === 'number' ? initialLocation.lat : parseFloat(initialLocation.lat);
        const lng = typeof initialLocation.lng === 'number' ? initialLocation.lng : parseFloat(initialLocation.lng);
        
        if (!isNaN(lat) && !isNaN(lng)) {
            initialCoords = [lat, lng];
        } else {
            initialCoords = [currentLocation.lat, currentLocation.lng];
        }
    } else {
        initialCoords = [currentLocation.lat, currentLocation.lng];
    }
    
    // Inicializar o mapa
    map = L.map('map', {zoomControl: false}).setView(initialCoords, 13);
    
    // Adicionar camada do mapa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    // Adicionar marcador inicial
    marker = L.marker(initialCoords, {
        draggable: true
    }).addTo(map);
    
    // Se tiver localização inicial válida, atualizar coordenadas
    if (initialLocation && initialLocation.lat && initialLocation.lng) {
        const lat = typeof initialLocation.lat === 'number' ? initialLocation.lat : parseFloat(initialLocation.lat);
        const lng = typeof initialLocation.lng === 'number' ? initialLocation.lng : parseFloat(initialLocation.lng);
        
        if (!isNaN(lat) && !isNaN(lng)) {
            updateLocationCoordinates(lat, lng);
            document.getElementById('location-address').textContent = `Endereço: ${initialLocation.address || 'Endereço não disponível'}`;
        }
    } else {
        // Atualizar com coordenadas iniciais
        updateLocationCoordinates(initialCoords[0], initialCoords[1]);
    }
    
    // Atualizar coordenadas quando o marcador for movido
    marker.on('dragend', function(e) {
        const position = marker.getLatLng();
        updateLocationCoordinates(position.lat, position.lng);
        reverseGeocode(position.lat, position.lng);
    });
    
    // Adicionar clique no mapa para mover o marcador
    map.on('click', function(e) {
        marker.setLatLng(e.latlng);
        updateLocationCoordinates(e.latlng.lat, e.latlng.lng);
        reverseGeocode(e.latlng.lat, e.latlng.lng);
    });
    
    // Configurar busca de localização
    const searchButton = document.getElementById('search-location');
    const searchInput = document.getElementById('event-location-search');
    
    if (searchButton && searchInput) {
        searchButton.addEventListener('click', searchLocation);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchLocation();
            }
        });
    }
    
    // Tentar obter localização atual do usuário (apenas se não tiver localização inicial)
    if (!initialLocation && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            function(position) {
                const userLat = position.coords.latitude;
                const userLng = position.coords.longitude;
                
                map.setView([userLat, userLng], 13);
                marker.setLatLng([userLat, userLng]);
                updateLocationCoordinates(userLat, userLng);
                reverseGeocode(userLat, userLng);
            },
            function(error) {
                console.log('Erro ao obter localização:', error);
            }
        );
    }
}

function searchLocation() {
    const query = document.getElementById('event-location-search').value;
    
    if (!query) return;
    
    // Mostrar loading
    document.getElementById('location-address').textContent = 'Endereço: Buscando...';
    
    // Usar Nominatim para geocoding
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`)
        .then(response => response.json())
        .then(data => {
            if (data && data.length > 0) {
                const lat = parseFloat(data[0].lat);
                const lng = parseFloat(data[0].lon);
                
                // Verificar se as coordenadas são válidas
                if (isNaN(lat) || isNaN(lng)) {
                    throw new Error('Coordenadas inválidas retornadas pela busca');
                }
                
                map.setView([lat, lng], 15);
                marker.setLatLng([lat, lng]);
                updateLocationCoordinates(lat, lng);
                
                // Atualizar o campo de endereço
                const address = data[0].display_name;
                document.getElementById('event-location-search').value = address;
                document.getElementById('event-location-address').value = address;
                document.getElementById('location-address').textContent = `Endereço: ${address}`;
                
                // Sugerir nome baseado no local encontrado
                const locationNameInput = document.getElementById('event-location-name');
                if (locationNameInput && !locationNameInput.value.trim()) {
                    const suggestedName = data[0].name || data[0].display_name.split(',')[0];
                    locationNameInput.placeholder = `Ex: ${suggestedName}`;
                }
            } else {
                // alert('Local não encontrado. Tente outro termo de busca.');
                Swal.fire({
                    title: 'Atenção!',
                    text: 'Local não encontrado. Tente outro termo de busca.',
                    icon: 'warning',
                    confirmButtonText: 'OK',
                    customClass: {
                        confirmButton: 'custom-confirm-button'
                    },
                    color: '#ffff',
                    background: '#050911ff',
                    buttonsStyling: false
                });
                document.getElementById('location-address').textContent = 'Endereço: Não encontrado';
            }
        })
        .catch(error => {
            // console.error('Erro na busca:', error);
            // alert('Erro ao buscar localização.');
            Swal.fire({
                title: 'Erro!',
                text: 'Erro ao buscar localização.',
                icon: 'error',
                confirmButtonText: 'OK',
                customClass: {
                    confirmButton: 'custom-confirm-button'
                },
                color: '#ffff',
                background: '#050911ff',
                buttonsStyling: false
            });
            document.getElementById('location-address').textContent = 'Endereço: Erro na busca';
        });
}

function reverseGeocode(lat, lng) {
    // Garantir que lat e lng são números
    const numLat = typeof lat === 'number' ? lat : parseFloat(lat);
    const numLng = typeof lng === 'number' ? lng : parseFloat(lng);
    
    if (isNaN(numLat) || isNaN(numLng)) {
        console.error('Coordenadas inválidas para reverse geocoding:', lat, lng);
        document.getElementById('location-address').textContent = 'Endereço: Coordenadas inválidas';
        return;
    }
    
    fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${numLat}&lon=${numLng}`)
        .then(response => response.json())
        .then(data => {
            if (data && data.display_name) {
                const address = data.display_name;
                const searchInput = document.getElementById('event-location-search');
                const addressInput = document.getElementById('event-location-address');
                
                if (searchInput) searchInput.value = address;
                if (addressInput) addressInput.value = address;
                
                // Atualizar o display do endereço
                document.getElementById('location-address').textContent = `Endereço: ${address}`;
                
                // Se o nome do local estiver vazio, sugerir um nome baseado no tipo de local
                const locationName = document.getElementById('event-location-name');
                if (locationName && !locationName.value.trim()) {
                    const suggestedName = suggestLocationName(data);
                    locationName.placeholder = `Ex: ${suggestedName}`;
                }
            } else {
                document.getElementById('location-address').textContent = 'Endereço: Não encontrado';
            }
        })
        .catch(error => {
            console.error('Erro no reverse geocoding:', error);
            document.getElementById('location-address').textContent = 'Endereço: Erro ao buscar';
        });
}

// Função para sugerir nome baseado no tipo de local
function suggestLocationName(data) {
    if (data.address) {
        if (data.address.amenity) {
            // É um estabelecimento (restaurante, café, etc)
            if (data.address.name) return data.address.name;
            return data.address.amenity;
        }
        if (data.address.tourism) {
            // É ponto turístico
            if (data.address.name) return data.address.name;
            return data.address.tourism;
        }
        if (data.address.leisure) {
            // Área de lazer
            if (data.address.name) return data.address.name;
            return data.address.leisure;
        }
        if (data.address.road && data.address.house_number) {
            // Endereço residencial
            return `Casa na ${data.address.road}`;
        }
    }
    return "Nosso lugar especial";
}

function updateLocationCoordinates(lat, lng) {
    // Garantir que lat e lng sejam números
    const numLat = typeof lat === 'number' ? lat : parseFloat(lat) || 0;
    const numLng = typeof lng === 'number' ? lng : parseFloat(lng) || 0;
    
    document.getElementById('location-coordinates').textContent = 
        `Coordenadas: ${numLat.toFixed(6)}, ${numLng.toFixed(6)}`;
    document.getElementById('event-location-lat').value = numLat;
    document.getElementById('event-location-lng').value = numLng;
    
    // Limpar endereço temporariamente enquanto busca novo
    document.getElementById('location-address').textContent = 'Endereço: Buscando...';
}

// Função para inicializar o mapa no preview
function initEventDetailMap(lat, lng, locationName) {
    // Garantir que lat e lng são números
    const numLat = typeof lat === 'number' ? lat : parseFloat(lat);
    const numLng = typeof lng === 'number' ? lng : parseFloat(lng);
    
    if (isNaN(numLat) || isNaN(numLng)) {
        console.error('Coordenadas inválidas para event detail map:', lat, lng);
        return;
    }
    
    const eventMap = L.map('event-detail-map', {zoomControl: false}).setView([numLat, numLng], 15);
    
    // Usar um estilo mais clean
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(eventMap);
    
    // Adicionar marcador personalizado
    const eventMarker = L.marker([numLat, numLng]).addTo(eventMap);
    
    // Adicionar popup com o nome do local
    if (locationName) {
        eventMarker.bindPopup(`<strong>📍 ${locationName}</strong>`).openPopup();
    }
    
    // Ajustar o viewport do mapa
    eventMap.invalidateSize();
}

// Função para inicializar o mapa nos detalhes do evento (CORRIGIDA - remover duplicata)
function initEventDetailMap(lat, lng, locationName) {
    // Garantir que lat e lng são números
    const numLat = typeof lat === 'number' ? lat : parseFloat(lat);
    const numLng = typeof lng === 'number' ? lng : parseFloat(lng);
    
    if (isNaN(numLat) || isNaN(numLng)) {
        console.error('Coordenadas inválidas para event detail map:', lat, lng);
        return;
    }
    
    const eventMap = L.map('event-detail-map', {zoomControl: false}).setView([numLat, numLng], 15);
    
    // Usar um estilo mais clean
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(eventMap);
    
    // Adicionar marcador personalizado
    const eventMarker = L.marker([numLat, numLng]).addTo(eventMap);
    
    // Adicionar popup com o nome do local
    if (locationName) {
        eventMarker.bindPopup(`<strong>📍 ${locationName}</strong>`).openPopup();
    }
    
    // Ajustar o viewport do mapa
    eventMap.invalidateSize();
}

// Função para inicializar o mapa no preview (ADICIONAR ESTA FUNÇÃO)
function initPreviewMap(lat, lng, locationName) {
    // Garantir que lat e lng são números
    const numLat = typeof lat === 'number' ? lat : parseFloat(lat);
    const numLng = typeof lng === 'number' ? lng : parseFloat(lng);
    
    if (isNaN(numLat) || isNaN(numLng)) {
        console.error('Coordenadas inválidas para preview map:', lat, lng);
        return;
    }
    
    const previewMap = L.map('preview-map', {zoomControl: false}).setView([numLat, numLng], 15);
    
    // Usar um estilo mais clean para o preview
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(previewMap);
    
    // Adicionar marcador
    const previewMarker = L.marker([numLat, numLng]).addTo(previewMap);
    
    // Adicionar popup com o nome do local se existir
    if (locationName) {
        previewMarker.bindPopup(`<strong>${locationName}</strong>`).openPopup();
    }
    
    // Ajustar o viewport do mapa
    previewMap.invalidateSize();
}

// Função para inicializar o mapa principal
function initMainMap() {
    // Verificar se existem momentos com localização
    const momentosComLocalizacao = DATA.timeline.filter(event => 
        event.location && event.location.lat && event.location.lng
    );
    
    if (momentosComLocalizacao.length === 0) {
        document.getElementById('map').innerHTML = `
            <div style="display: flex; align-items: center; justify-content: center; height: 100%; color: var(--muted);">
                <p>Nenhum momento com localização ainda</p>
            </div>
        `;
        return;
    }
    
    // Calcular o centro do mapa baseado nos momentos
    const center = calcularCentroMapa(momentosComLocalizacao);
    
    // Inicializar o mapa
    const mainMap = L.map('map', {zoomControl: false}).setView(center, 12);
    
    // Adicionar camada do mapa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(mainMap);
    
    // Adicionar marcadores para cada momento
    momentosComLocalizacao.forEach(event => {
        const lat = parseFloat(event.location.lat);
        const lng = parseFloat(event.location.lng);
        
        if (!isNaN(lat) && !isNaN(lng)) {
            // Criar ícone personalizado
            const customIcon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="color: white; border-radius: 50%; width: 15px; height: 15px; display: flex; align-items: center; justify-content: center; font-size: 12px; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3);">📍</div>`,
                iconSize: [30, 30],
                iconAnchor: [15, 15]
            });
            
            const marker = L.marker([lat, lng], { icon: customIcon }).addTo(mainMap);
            
            // Criar popup com informações do momento
            const popupContent = `
                <div style="max-width: 200px;">
                    <h4 style="margin: 0 0 8px 0; color: black);">${event.title}</h4>
                    <p style="margin: 0 0 5px 0; color: var(--muted); font-size: 0.9em;">${event.date}</p>
                    ${event.location.name ? `<p style="margin: 0 0 8px 0; color: var(--accent); font-size: 0.9em;"><strong>📍 ${event.location.name}</strong></p>` : ''}
                    <button onclick="openEventFromMap('${event.id}')" style="background: var(--accent); color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 0.8em;">Ver Detalhes</button>
                </div>
            `;
            
            marker.bindPopup(popupContent);
        }
    });
    
    // Ajustar o mapa para mostrar todos os marcadores
    const group = new L.featureGroup(momentosComLocalizacao.map(event => {
        const lat = parseFloat(event.location.lat);
        const lng = parseFloat(event.location.lng);
        return !isNaN(lat) && !isNaN(lng) ? L.marker([lat, lng]) : null;
    }).filter(Boolean));
    
    if (group.getLayers().length > 0) {
        mainMap.fitBounds(group.getBounds().pad(0.1));
    }
}

// Função para calcular o centro do mapa baseado nos momentos
function calcularCentroMapa(momentos) {
    if (momentos.length === 0) {
        return [-23.5505, -46.6333]; // São Paulo como fallback
    }
    
    const lats = momentos.map(event => parseFloat(event.location.lat)).filter(lat => !isNaN(lat));
    const lngs = momentos.map(event => parseFloat(event.location.lng)).filter(lng => !isNaN(lng));
    
    if (lats.length === 0 || lngs.length === 0) {
        return [-23.5505, -46.6333];
    }
    
    const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
    
    return [centerLat, centerLng];
}

// Função para abrir evento a partir do mapa
function openEventFromMap(eventId) {
    const event = DATA.timeline.find(ev => ev.id === eventId);
    if (event) {
        modal.style.display = 'none'; // Fechar popup do mapa
        setTimeout(() => {
            openEventModal(event);
        }, 50);
    }
}

// Atualizar a função renderTimeline para incluir o mapa
function renderTimeline() {
    timelineEl.innerHTML = '';
    
    // Ordenar por data (mais recente primeiro)
    const sortedTimeline = [...DATA.timeline].sort((a, b) => 
        new Date(b.date) - new Date(a.date)
    );
    
    sortedTimeline.forEach((ev, i) => {
        const div = document.createElement('div');
        div.className = 'event';
        div.dataset.id = ev.id || i;

        const img = document.createElement('div');
        img.style.height = '120px';
        img.style.display = 'flex';
        img.style.alignItems = 'center';
        img.style.justifyContent = 'center';
        img.style.borderRadius = '8px';
        img.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))';

        img.innerHTML = ev.img ? 
            `<img src="${ev.img}" style="max-height: 100%; max-width: 100%; border-radius: 8px; object-fit: cover;">` : 
            `<div style="font-size:54px;opacity:0.12">❤️</div>`;

        const h = document.createElement('h4');
        h.innerText = ev.title + ' — ' + ev.date;

        const p = document.createElement('p');
        p.innerText = ev.text;

        div.appendChild(img);
        div.appendChild(h);
        div.appendChild(p);

        div.addEventListener('click', () => {
            openEventModal(ev);
        });

        timelineEl.appendChild(div);
    });
    
    // Inicializar o mapa após renderizar a timeline
    setTimeout(() => {
        initMainMap();
    }, 100);
}

// Função para lidar com o upload de memórias (apenas imagem)
function setupMemoryUpload() {
    const memoryButton = document.getElementById('adicionar-memoria-button');
    
    if (memoryButton) {
        memoryButton.addEventListener('click', function() {
            // Criar input de arquivo invisível com múltipla seleção
            const fileInput = document.createElement('input');
            fileInput.type = 'file';
            fileInput.accept = 'image/*';
            fileInput.multiple = true; // Permite seleção múltipla
            fileInput.style.display = 'none';
            
            // Limitar a 5 arquivos
            fileInput.addEventListener('change', async function(e) {
                if (e.target.files.length > 0) {
                    const files = Array.from(e.target.files);
                    
                    // Verificar limite de 5 fotos
                    if (files.length > 5) {
                        Swal.fire({
                            title: 'Atenção!',
                            text: 'Você pode selecionar no máximo 5 fotos por vez.',
                            icon: 'warning',
                            confirmButtonText: 'OK',
                            customClass: {
                                confirmButton: 'custom-confirm-button'
                            },
                            color: '#ffff',
                            background: '#050911ff',
                            buttonsStyling: false
                        });
                        return;
                    }
                    
                    // Verificar se todos são imagens
                    const invalidFiles = files.filter(file => !file.type.startsWith('image/'));
                    if (invalidFiles.length > 0) {
                        Swal.fire({
                            title: 'Atenção!',
                            text: 'Por favor, selecione apenas arquivos de imagem.',
                            icon: 'warning',
                            confirmButtonText: 'OK',
                            customClass: {
                                confirmButton: 'custom-confirm-button'
                            },
                            color: '#ffff',
                            background: '#050911ff',
                            buttonsStyling: false
                        });
                        return;
                    }
                    
                    // Verificar tamanho dos arquivos (máximo 5MB cada)
                    const oversizedFiles = files.filter(file => file.size > 10 * 1024 * 1024);
                    if (oversizedFiles.length > 0) {
                        Swal.fire({
                            title: 'Atenção!',
                            text: 'Cada imagem deve ter no máximo 10MB.',
                            icon: 'warning',
                            confirmButtonText: 'OK',
                            customClass: {
                                confirmButton: 'custom-confirm-button'
                            },
                            color: '#ffff',
                            background: '#050911ff',
                            buttonsStyling: false
                        });
                        return;
                    }
                    
                    try {
                        // Mostrar loading com contador
                        memoryButton.textContent = `Enviando 0/${files.length}...`;
                        memoryButton.disabled = true;
                        
                        let successCount = 0;
                        let errorCount = 0;
                        
                        // Fazer upload de cada arquivo sequencialmente
                        for (let i = 0; i < files.length; i++) {
                            const file = files[i];
                            
                            try {
                                // Atualizar contador
                                memoryButton.textContent = `Enviando ${i + 1}/${files.length}...`;
                                
                                // Fazer upload para ImgBB
                                const imageUrl = await uploadImageToImgBB(file);
                                
                                // Salvar no Firebase
                                await saveMemoryToFirebase(imageUrl);
                                
                                successCount++;
                                
                            } catch (error) {
                                console.error(`Erro ao enviar arquivo ${i + 1}:`, error);
                                errorCount++;
                            }
                        }
                        
                        // Recarregar a galeria
                        await loadGalleryFromFirebase();
                        
                        // Mostrar resultado
                        if (errorCount === 0) {
                            Swal.fire({
                                title: 'Sucesso!',
                                text: `Todas as ${successCount} memórias foram adicionadas com sucesso!`,
                                icon: 'success',
                                confirmButtonText: 'OK',
                                customClass: {
                                    confirmButton: 'custom-confirm-button'
                                },
                                color: '#ffff',
                                background: '#050911ff',
                                buttonsStyling: false
                            });
                        } else if (successCount > 0) {
                            Swal.fire({
                                title: 'Parcialmente concluído',
                                text: `${successCount} memórias adicionadas, ${errorCount} falharam.`,
                                icon: 'warning',
                                confirmButtonText: 'OK',
                                customClass: {
                                    confirmButton: 'custom-confirm-button'
                                },
                                color: '#ffff',
                                background: '#050911ff',
                                buttonsStyling: false
                            });
                        } else {
                            Swal.fire({
                                title: 'Erro!',
                                text: 'Não foi possível adicionar nenhuma memória. Tente novamente.',
                                icon: 'error',
                                confirmButtonText: 'OK',
                                customClass: {
                                    confirmButton: 'custom-confirm-button'
                                },
                                color: '#ffff',
                                background: '#050911ff',
                                buttonsStyling: false
                            });
                        }
                        
                    } catch (error) {
                        console.error('Erro geral no upload:', error);
                        Swal.fire({
                            title: 'Erro!',
                            text: 'Erro ao processar as fotos. Tente novamente.',
                            icon: 'error',
                            confirmButtonText: 'OK',
                            customClass: {
                                confirmButton: 'custom-confirm-button'
                            },
                            color: '#ffff',
                            background: '#050911ff',
                            buttonsStyling: false
                        });
                    } finally {
                        // Restaurar botão
                        memoryButton.textContent = 'Adicionar Memória';
                        memoryButton.disabled = false;
                    }
                }
            });
            
            // Adicionar ao DOM e clicar
            document.body.appendChild(fileInput);
            fileInput.click();
            document.body.removeChild(fileInput);
        });
    }
}

// Função para processar os uploads:
async function processMultipleUploads(files) {
    const memoryButton = document.getElementById('adicionar-memoria-button');
    
    try {
        memoryButton.textContent = `Enviando 0/${files.length}...`;
        memoryButton.disabled = true;
        
        let successCount = 0;
        
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            memoryButton.textContent = `Enviando ${i + 1}/${files.length}...`;
            
            const imageUrl = await uploadImageToImgBB(file);
            await saveMemoryToFirebase(imageUrl);
            successCount++;
        }
        
        await loadGalleryFromFirebase();
        
        Swal.fire({
            title: 'Sucesso!',
            text: `${successCount} memórias adicionadas com sucesso!`,
            icon: 'success',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
        
    } catch (error) {
        console.error('Erro no upload múltiplo:', error);
        Swal.fire({
            title: 'Erro!',
            text: 'Algumas memórias não puderam ser adicionadas.',
            icon: 'error',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
    } finally {
        memoryButton.textContent = 'Adicionar Memória';
        memoryButton.disabled = false;
    }
}

// Função para salvar memória no Firebase (apenas imagem)
async function saveMemoryToFirebase(imageUrl) {
    try {
        const memoryData = {
            imageUrl: imageUrl,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };
        
        await db.collection('memorias').add(memoryData);
        console.log('Memória salva com sucesso');
        
    } catch (error) {
        console.error('Erro ao salvar memória:', error);
        
        // FALLBACK: Salvar no localStorage
        const localMemories = JSON.parse(localStorage.getItem('memorias')) || [];
        localMemories.push({
            id: Date.now().toString(),
            imageUrl: imageUrl,
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('memorias', JSON.stringify(localMemories));
        
        console.log('Memória salva localmente como fallback');
        // Não lançar erro para não quebrar o fluxo
    }
}

// Função para carregar galeria do Firebase
async function loadGalleryFromFirebase() {
    try {
        const snapshot = await db.collection('memorias').orderBy('createdAt', 'desc').get();
        const memorias = snapshot.docs.map(doc => ({
            id: doc.id,
            imageUrl: doc.data().imageUrl
        }));
        
        renderGallery(memorias);
        
    } catch (error) {
        console.error('Erro ao carregar galeria:', error);
        // Fallback para localStorage
        const localMemories = JSON.parse(localStorage.getItem('memorias')) || [];
        renderGallery(localMemories);
    }
}

// Função para renderizar a galeria
function renderGallery(memorias) {
    const galleryEl = document.getElementById('gallery');
    
    if (!galleryEl) return;
    
    galleryEl.innerHTML = '';
    
    memorias.forEach(memory => {
        const memoryDiv = document.createElement('div');
        memoryDiv.className = 'gallery-item';
        
        memoryDiv.innerHTML = `
            <img src="${memory.imageUrl}" alt="Memória especial">

        `;
        
        // Adicionar clique para ampliar
        memoryDiv.addEventListener('click', function(e) {
            // Não abrir modal se clicar no botão de excluir
            if (!e.target.classList.contains('delete-memory-btn')) {
                openImageModal(memory.imageUrl, memory.id);
            }
        });
        
        galleryEl.appendChild(memoryDiv);
    });
    
    // Adicionar eventos aos botões de excluir
    document.querySelectorAll('.delete-memory-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Impedir que clique propague para o item da galeria
            const memoryId = this.getAttribute('data-id');
            const imageUrl = this.getAttribute('data-image');
            deleteMemory(memoryId, imageUrl);
        });
    });
}

// Função para excluir memória
async function deleteMemory(memoryId, imageUrl) {
    // if (!confirm('Tem certeza que deseja excluir esta memória? Esta ação não pode ser desfeita.')) {
    //     return;
    // }
    
    const result = await Swal.fire({
        title: 'Atenção!',
        text: 'Tem certeza que deseja excluir esta memória? Esta ação não pode ser desfeita.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: {
            confirmButton: 'custom-confirm-button',
            cancelButton: 'swal-cancel-button'
        },
        color: '#ffff',
        background: '#050911ff',
        buttonsStyling: true, // Deixe como true
        reverseButtons: true
    });

    if (!result.isConfirmed) {
        return;
    }

    try {
        // Excluir do Firebase
        await db.collection('memorias').doc(memoryId).delete();
        
        // Tentar excluir do ImgBB (se for uma URL do ImgBB)
        if (imageUrl.includes('imgbb.com')) {
            await deleteImageFromImgBB(imageUrl);
        }
        
        // Excluir do localStorage
        const localMemories = JSON.parse(localStorage.getItem('memorias')) || [];
        const updatedLocalMemories = localMemories.filter(memory => memory.id !== memoryId);
        localStorage.setItem('memorias', JSON.stringify(updatedLocalMemories));
        
        // Recarregar galeria
        await loadGalleryFromFirebase();
        
        // alert('Memória excluída com sucesso!');
        Swal.fire({
            title: 'Sucesso!',
            text: 'Memória excluída com sucesso.',
            icon: 'success',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
        
    } catch (error) {
        console.error('Erro ao excluir memória:', error);
        // alert('Erro ao excluir memória. Tentando excluir localmente...');
        Swal.fire({
            title: 'Erro!',
            text: 'Erro ao excluir memória. Tentando novamente mais tarde.',
            icon: 'error',
            confirmButtonText: 'OK',
            customClass: {
                confirmButton: 'custom-confirm-button'
            },
            color: '#ffff',
            background: '#050911ff',
            buttonsStyling: false
        });
        
        // Fallback: excluir localmente
        const localMemories = JSON.parse(localStorage.getItem('memorias')) || [];
        const updatedLocalMemories = localMemories.filter(memory => memory.id !== memoryId);
        localStorage.setItem('memorias', JSON.stringify(updatedLocalMemories));
        
        renderGallery(updatedLocalMemories);
    }
}

// Função para tentar excluir imagem do ImgBB
async function deleteImageFromImgBB(imageUrl) {
    try {
        // O ImgBB não fornece uma API pública para exclusão, então apenas registramos
        console.log('Imagem do ImgBB para exclusão:', imageUrl);
        // Em uma implementação real, você precisaria da API de exclusão do ImgBB
        // que requer autenticação e geralmente não está disponível no plano gratuito
    } catch (error) {
        console.error('Erro ao tentar excluir do ImgBB:', error);
        // Não impedir o fluxo principal se falhar a exclusão no ImgBB
    }
}

// Função para abrir imagem em modal com opção de excluir
function openImageModal(imageUrl, memoryId = null) {
    const modalHTML = `
        <div class="image-modal">
            <div class="image-modal-content">
                <img src="${imageUrl}" alt="Memória em tamanho maior">
                ${memoryId ? `
                    <div class="image-modal-actions">
                        <button id="delete-from-modal" class="btn-danger" data-id="${memoryId}" data-image="${imageUrl}">Excluir Memória</button>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    openModal(modalHTML);
    
    // Adicionar evento ao botão de excluir no modal
    if (memoryId) {
        document.getElementById('delete-from-modal').addEventListener('click', function() {
            const memoryId = this.getAttribute('data-id');
            const imageUrl = this.getAttribute('data-image');
            modal.style.display = 'none';
            setTimeout(() => {
                deleteMemory(memoryId, imageUrl);
            }, 50);
        });
    }
}

// Executar tudo quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Calcular e mostrar os dias
    const diasConheceram = calcularDias(dataQueSeConheceram);
    const diasNamoro = calcularDias(dataInicioNamoro);
    
    document.getElementById('dias-conheceram').textContent = diasConheceram;
    document.getElementById('dias-namoro').textContent = diasNamoro;
    
    // Carregar mensagem do dia
    carregarMensagemDoDia();

    // Carregar timeline do Firebase
    loadTimelineFromFirebase();

    // Carregar galeria do Firebase
    loadGalleryFromFirebase();

    // Evento de clique ao botão de adicionar evento
    const addEventButton = document.getElementById('adicionar-evento-button');
    if (addEventButton) {
        addEventButton.addEventListener('click', () => openAddEventModal());
    }

    // Configurar upload de memórias
    setupMemoryUpload();

    // Renderizar Qualidades
    renderizarQualidades();

    // Renderizar Planos
    renderizarPlanos();
});