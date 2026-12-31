package com.example.util;

import com.vaadin.flow.component.HasStyle;

/**
 * A CSS utility class that excludes the other constants of its enum, for example one of the gap sizes.
 * <p>
 * The static methods replace whichever constant an element currently has, so components don't have to remember
 * the previous value themselves.
 */
public interface UtilityClass {

    /**
     * Gets the CSS class name.
     */
    String getClassName();

    /**
     * Applies the given utility class, replacing any other constant of the same enum.
     */
    static <E extends Enum<E> & UtilityClass> void set(HasStyle target, E value) {
        remove(target, value.getDeclaringClass());
        target.addClassName(value.getClassName());
    }

    /**
     * Applies the given utility class from the given breakpoint up, replacing any other constant of the same enum
     * at that breakpoint.
     */
    static <E extends Enum<E> & UtilityClass> void set(HasStyle target, Breakpoint breakpoint, E value) {
        remove(target, breakpoint, value.getDeclaringClass());
        target.addClassName(breakpoint.prefix(value.getClassName()));
    }

    /**
     * Removes every utility class of the given enum.
     */
    static <E extends Enum<E> & UtilityClass> void remove(HasStyle target, Class<E> type) {
        for (E constant : type.getEnumConstants()) {
            target.removeClassName(constant.getClassName());
        }
    }

    /**
     * Removes every utility class of the given enum at the given breakpoint.
     */
    static <E extends Enum<E> & UtilityClass> void remove(HasStyle target, Breakpoint breakpoint, Class<E> type) {
        for (E constant : type.getEnumConstants()) {
            target.removeClassName(breakpoint.prefix(constant.getClassName()));
        }
    }
}
