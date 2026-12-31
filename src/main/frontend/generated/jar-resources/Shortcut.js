/*
 * Copyright 2000-2026 Vaadin Ltd.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not
 * use this file except in compliance with the License. You may obtain a copy of
 * the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */
function isOpenOverlay(node) {
    const element = node;
    return element?.nodeType === Node.ELEMENT_NODE && (element.matches(':popover-open') || element.matches(':modal'));
}
// Nearest open popover/modal ancestor of the given node in the flattened
// (composed) tree, so slotted light-DOM content resolves to the overlay in a
// component's shadow root.
function scopeOf(node) {
    let current = node;
    while (current) {
        if (isOpenOverlay(current)) {
            return current;
        }
        current =
            current.assignedSlot ?? current.parentNode ?? current.host ?? null;
    }
    return null;
}
// Nearest open popover/modal ancestor of the event target.
function eventScope(event) {
    return event.composedPath().find(isOpenOverlay) ?? null;
}
// Popover/modal scope the event actually originated from.
//
// A relayed clone (see registerKeydownDelegate) carries the real origin scope
// in _vaadinShortcutOriginScope, because its own composedPath points at the
// listenOn element and no longer reflects where the keydown happened.
function originScope(event) {
    return '_vaadinShortcutOriginScope' in event ? (event._vaadinShortcutOriginScope ?? null) : eventScope(event);
}
function splitModifiers(modifiers) {
    return modifiers.split(' ').filter((modifier) => modifier.length > 0);
}
// Whether the keydown is the key of the shortcut, given as a key code or a key
// value, with exactly the modifiers the shortcut asks for.
function matchesKeyCombination(event, combination) {
    return ((combination.keys.includes(event.code) || combination.keys.includes(event.key)) &&
        splitModifiers(combination.requiredModifiers).every((modifier) => event.getModifierState(modifier)) &&
        !splitModifiers(combination.forbiddenModifiers).some((modifier) => event.getModifierState(modifier)));
}
const $wnd = window;
$wnd.Vaadin ??= {};
$wnd.Vaadin.Flow ??= {};
const shortcut = {
    // Delegate path: suppress when an open popover/modal sits between the event
    // target and the boundary element the listener is attached to. Returns true
    // when the shortcut is allowed to fire. Fails open on error.
    eventWithinBoundary(event, boundary) {
        try {
            const path = event.composedPath();
            const boundaryIndex = path.indexOf(boundary);
            if (boundaryIndex < 0) {
                return true;
            }
            return !path.slice(0, boundaryIndex).some(isOpenOverlay);
        }
        catch (_e) {
            return true;
        }
    },
    // Normal path: fire only when the event and the shortcut owner (located via
    // the given attribute selector) share the same popover/modal scope. Returns
    // true when the shortcut is allowed to fire. Fails open on error.
    eventInOwnerScope(event, ownerSelector) {
        try {
            const owner = document.querySelector(ownerSelector);
            if (!owner) {
                return true;
            }
            return originScope(event) === scopeOf(owner);
        }
        catch (_e) {
            return true;
        }
    },
    // Normal path for a shortcut owned by the UI: the owner is <body>, which can
    // never sit inside an open popover/modal, so sharing its scope simply means
    // the event did not originate inside one. Expressed without an owner selector
    // so that every UI-owned shortcut yields the same filter expression.
    eventInTopLevelScope(event) {
        try {
            return originScope(event) === null;
        }
        catch (_e) {
            return true;
        }
    },
    // Listener filter of a shortcut: true when the keydown is the shortcut and,
    // when asked for, originates from the scope of the shortcut owner. Only a
    // keydown that passes gets the side effects, so typing is not blocked.
    matchKeydown(event, options) {
        if (!matchesKeyCombination(event, options)) {
            return false;
        }
        // Checked before the side effects, so that an event from a nested
        // popover/modal is left untouched.
        if (options.checkOwnerScope) {
            const inScope = options.ownerSelector === null
                ? shortcut.eventInTopLevelScope(event)
                : shortcut.eventInOwnerScope(event, options.ownerSelector);
            if (!inScope) {
                return false;
            }
        }
        if (options.preventDefault) {
            event.preventDefault();
        }
        if (options.stopPropagation) {
            event.stopPropagation();
        }
        if (options.resetFocus) {
            $wnd.Vaadin.Flow.resetFocus();
        }
        return true;
    },
    // Relays keydown events from a browser-only element, returned by
    // locateDelegate called with listenOn as this, to the listenOn component.
    // When a keydown is the shortcut, a clone is re-dispatched to listenOn so the
    // server-side shortcut listener fires.
    registerKeydownDelegate(listenOn, locateDelegate, options) {
        const delegate = locateDelegate.call(listenOn);
        if (!delegate) {
            throw new Error('Shortcut listenOn element not found with the given JS locator');
        }
        delegate.addEventListener('keydown', (event) => {
            const keyEvent = event;
            // The guard runs on the original event: the clone loses its origin.
            if (matchesKeyCombination(keyEvent, options) &&
                (!options.checkBoundary || shortcut.eventWithinBoundary(keyEvent, delegate))) {
                if (options.resetFocus) {
                    $wnd.Vaadin.Flow.resetFocus();
                }
                const clone = new keyEvent.constructor(keyEvent.type, keyEvent);
                // Remember where the keydown actually originated: the clone is
                // re-targeted at listenOn, so its composedPath can no longer tell a
                // downstream owner-scope guard that the event came from this overlay.
                clone._vaadinShortcutOriginScope = eventScope(keyEvent);
                listenOn.dispatchEvent(clone);
                if (!options.allowDefault) {
                    keyEvent.preventDefault();
                }
                keyEvent.stopPropagation();
            }
        });
    }
};
$wnd.Vaadin.Flow.shortcut = shortcut;
export {};
//# sourceMappingURL=Shortcut.js.map