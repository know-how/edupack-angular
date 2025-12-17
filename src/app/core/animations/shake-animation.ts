import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';

export const shakeAnimation = trigger('shake', [
    state('idle', style({ transform: 'translateX(0)' })),
    state('shaking', style({ transform: 'translateX(0)' })),
    transition('idle => shaking', [
        animate('400ms', keyframes([
            style({ transform: 'translateX(0)', offset: 0 }),
            style({ transform: 'translateX(-10px)', offset: 0.1 }),
            style({ transform: 'translateX(10px)', offset: 0.2 }),
            style({ transform: 'translateX(-10px)', offset: 0.3 }),
            style({ transform: 'translateX(10px)', offset: 0.4 }),
            style({ transform: 'translateX(-10px)', offset: 0.5 }),
            style({ transform: 'translateX(10px)', offset: 0.6 }),
            style({ transform: 'translateX(-10px)', offset: 0.7 }),
            style({ transform: 'translateX(10px)', offset: 0.8 }),
            style({ transform: 'translateX(-5px)', offset: 0.9 }),
            style({ transform: 'translateX(0)', offset: 1.0 })
        ]))
    ]),
    transition('shaking => idle', [])
]);

export const pulseAnimation = trigger('pulse', [
    transition('* => pulse', [
        animate('300ms', keyframes([
            style({ transform: 'scale(1)', offset: 0 }),
            style({ transform: 'scale(1.05)', offset: 0.5 }),
            style({ transform: 'scale(1)', offset: 1.0 })
        ]))
    ])
]);
