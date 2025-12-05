import { Whiteboard } from './whiteboard';

document.addEventListener('DOMContentLoaded', () => {
    const whiteboard = new Whiteboard({
        canvasId: 'whiteboard-canvas',
        hubUrl: '/whiteboardHub',
        defaultColor: '#000000',
        defaultWidth: 2
    });

    whiteboard.start();

    // Color picker
    const colorPicker = document.getElementById('color-picker') as HTMLInputElement;
    if (colorPicker) {
        colorPicker.addEventListener('change', (e) => {
            const target = e.target as HTMLInputElement;
            whiteboard.setColor(target.value);
        });
    }

    // Width slider
    const widthSlider = document.getElementById('width-slider') as HTMLInputElement;
    const widthValue = document.getElementById('width-value');
    if (widthSlider && widthValue) {
        widthSlider.addEventListener('input', (e) => {
            const target = e.target as HTMLInputElement;
            const width = parseInt(target.value);
            whiteboard.setWidth(width);
            widthValue.textContent = width.toString();
        });
    }

    // Eraser toggle button
    const eraserBtn = document.getElementById('eraser-btn');
    if (eraserBtn) {
        eraserBtn.addEventListener('click', () => {
            whiteboard.toggleEraser();
            if (whiteboard.isEraser()) {
                eraserBtn.classList.add('active');
                eraserBtn.textContent = 'Lápiz';
            } else {
                eraserBtn.classList.remove('active');
                eraserBtn.textContent = 'Borrador';
            }
        });
    }

    // Clear button
    const clearBtn = document.getElementById('clear-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('¿Estás seguro de que quieres limpiar TODO el whiteboard? Esta acción afectará a todos los usuarios.')) {
                whiteboard.clear();
            }
        });
    }
});
