// src/types/events.d.ts
export type OpenChangeDetail = { isOpen: boolean; };
export type PressedChangeDetail = { isPressed: boolean; };

declare global {
    interface HTMLElementEventMap {
        'modal:change': CustomEvent<OpenChangeDetail>;
        'sidebar:change': CustomEvent<OpenChangeDetail>;
        'toggle-button:change': CustomEvent<PressedChangeDetail>;
    }
    
    interface WindowEventMap {
        [key: `modal:change:${string}`]: CustomEvent<OpenChangeDetail>;
        [key: `sidebar:change:${string}`]: CustomEvent<OpenChangeDetail>;
        [key: `toggle-button:change:${string}`]: CustomEvent<PressedChangeDetail>;
    }
};