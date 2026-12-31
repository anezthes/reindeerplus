package com.example.components;

import com.example.theme.CheckboxTheme;
import com.vaadin.flow.component.checkbox.Checkbox;

/**
 * A toggle switch component that extends Checkbox with switch styling.
 */
public class Switch extends Checkbox {

    /**
     * Creates an empty switch with default styling.
     */
    public Switch() {
        getElement().getThemeList().add(CheckboxTheme.SWITCH);
    }

    /**
     * Creates a switch with a text label.
     */
    public Switch(String labelText) {
        this();
        setLabel(labelText);
    }

    /**
     * Creates a switch with an initial checked state.
     */
    public Switch(boolean initialValue) {
        this();
        setValue(initialValue);
    }

    /**
     * Creates a switch with a label and initial checked state.
     */
    public Switch(String labelText, boolean initialValue) {
        this(labelText);
        setValue(initialValue);
    }

    /**
     * Creates a switch with a label and value change listener.
     */
    public Switch(String label,
                  ValueChangeListener<ComponentValueChangeEvent<Checkbox, Boolean>> listener) {
        this(label);
        addValueChangeListener(listener);
    }

    /**
     * Creates a switch with an initial value and value change listener.
     */
    public Switch(boolean initialValue,
                  ValueChangeListener<ComponentValueChangeEvent<Checkbox, Boolean>> listener) {
        this(initialValue);
        addValueChangeListener(listener);
    }

    /**
     * Creates a switch with a label, initial value, and value change listener.
     */
    public Switch(String labelText, boolean initialValue,
                  ValueChangeListener<ComponentValueChangeEvent<Checkbox, Boolean>> listener) {
        this(labelText, initialValue);
        addValueChangeListener(listener);
    }
}
