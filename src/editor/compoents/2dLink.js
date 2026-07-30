import { CSS2DObject } from 'three/examples/jsm/renderers/CSS2DRenderer.js';

// 导出组件定义
export default {
    name: '2D链接',
    label: '2D链接',

    // 创建组件
    create: function (storage, { transformControls }) {
        // 初始参数
        const params = {
            text: storage?.text || '🏠主页',
            fontSize: storage?.fontSize || Math.floor(Math.random() * 8 + 16) + "px",
            color: '#bedfff',
            bold: 'normal',
            editMode: false,
            url: storage?.url || window.location.origin,
            imgSrc: storage?.imgSrc || `${import.meta.env.BASE_URL}scene-editor-mark.png`
        };
        
        // 创建根容器
        const container = document.createElement("div");
        // container.style.width = "200px";
        container.style.borderRadius = "8px";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.alignItems = "center";
        container.style.gap = "8px";
        
        const createElement = (tag, styles = {}) => {
            const element = document.createElement(tag);
            Object.assign(element.style, styles);
            return element;
        };

        const header = createElement('div', { width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' });
        const headerLabel = createElement('span', { fontSize: '12px', color: '#b1b1b1' });
        headerLabel.textContent = '点图控制';
        const editBtn = createElement('button', { pointerEvents: 'auto', border: 'none', background: 'none', cursor: 'pointer', fontSize: '12px' });
        editBtn.type = 'button';
        editBtn.title = '编辑文字';
        editBtn.textContent = '编辑';
        header.append(headerLabel, editBtn);

        const content = createElement('div', { display: 'flex', justifyContent: 'center', alignItems: 'center' });
        const imgContainer = createElement('div', { pointerEvents: 'auto', width: '64px', height: '64px', cursor: 'pointer' });
        const image = createElement('img', { width: '100%', height: '100%', objectFit: 'scale-down' });
        image.src = params.imgSrc;
        image.alt = '';
        imgContainer.appendChild(image);

        const textDisplay = createElement('div', { textAlign: 'center', width: '100%', pointerEvents: 'auto', cursor: 'pointer' });
        const textSpan = createElement('a', { fontSize: params.fontSize, color: params.color, fontWeight: params.bold });
        textSpan.target = '_blank';
        textSpan.rel = 'noopener noreferrer';
        textSpan.href = params.url;
        textSpan.textContent = params.text;
        textDisplay.appendChild(textSpan);
        content.append(imgContainer, textDisplay);

        const textEditor = createElement('div', { width: '100%', display: 'none', flexDirection: 'column', gap: '8px' });
        const textInput = createElement('input', {
            pointerEvents: 'auto', width: '100%', padding: '5px 8px', border: '1px solid rgba(168, 212, 253, 0.5)',
            borderRadius: '4px', backgroundColor: 'rgba(40, 40, 40, 0.7)', color: '#fff', fontSize: '14px',
            outline: 'none', boxSizing: 'border-box'
        });
        textInput.type = 'text';
        textInput.value = params.text;
        const actions = createElement('div', { display: 'flex', justifyContent: 'flex-end', gap: '8px' });
        const createActionButton = (text, backgroundColor) => {
            const button = createElement('button', {
                pointerEvents: 'auto', padding: '4px 8px', border: 'none', borderRadius: '4px',
                backgroundColor, color: '#fff', cursor: 'pointer', fontSize: '12px'
            });
            button.type = 'button';
            button.textContent = text;
            return button;
        };
        const cancelBtn = createActionButton('取消', '#555');
        const confirmBtn = createActionButton('确认', '#3a7eff');
        actions.append(cancelBtn, confirmBtn);
        textEditor.append(textInput, actions);
        container.append(header, content, textEditor);
        
        // 构建CSS2D对象
        const mesh = new CSS2DObject(container);
        
        // 存储参数
        mesh.userData.params = params;
        
        // 图片点击事件 - 附加到变换控制器
        imgContainer.addEventListener('click', () => transformControls.attach(mesh));
        
        // 编辑按钮点击事件
        editBtn.addEventListener('click', () => {
            params.editMode = true;
            textDisplay.style.display = "none";
            textEditor.style.display = "flex";
            textInput.value = params.text + '——' + params.url
            textInput.focus();
            textInput.select();
        });
        
        // 取消按钮点击事件
        cancelBtn.addEventListener('click', () => {
            params.editMode = false;
            textEditor.style.display = "none";
            textDisplay.style.display = "block";
            textInput.value = params.text;
        });
        
        // 确认按钮点击事件
        confirmBtn.addEventListener('click', () => {
            params.text = textInput.value.split('——')[0];
            textSpan.textContent = params.text;
            if(textInput.value.split('——')[1]){
                params.url = textInput.value.split('——')[1];
                textSpan.href = params.url;
            }
            params.editMode = false;
            textEditor.style.display = "none";
            textDisplay.style.display = "block";
        });
        
        // 输入框按回车确认
        textInput.addEventListener('keyup', (event) => {
            if (event.key === 'Enter') {
                confirmBtn.click();
            }
        });
        
        return mesh;
    },
    
    // 获取存储数据
    getStorage: function(mesh) {
        return mesh.userData.params;
    },
};
