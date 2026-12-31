package com.example.components;

import com.example.util.Breakpoint;
import com.example.util.FlexRowBreakpoint;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.html.DescriptionList;
import com.vaadin.flow.theme.lumo.LumoUtility.Flex;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

/**
 * A responsive key-value pair component using HTML description list semantics.
 */
public class KeyValuePair extends Layout {

    private DescriptionList.Term key;
    private DescriptionList.Description value;
    private FlexRowBreakpoint breakpoint;
    private KeyPosition keyPosition;

    /**
     * Creates a key-value pair with text content.
     */
    public KeyValuePair(String key, String value) {
        this(new Text(key), new Text(value));
    }

    /**
     * Creates a key-value pair with a text label and component value.
     */
    public KeyValuePair(String key, Component value) {
        this(new Text(key), value);
    }

    /**
     * Creates a key-value pair with key and value components.
     */
    public KeyValuePair(Component key, Component value) {
        initStyles();
        initKey(key);
        initValue(value);

        add(this.key, this.value);

        // Default position and width
        setKeyPosition(KeyPosition.SIDE);
        setKeyWidth(25, Unit.PERCENTAGE);
    }

    private void initStyles() {
        addClassNames(Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(AlignItems.BASELINE);
        setBreakpoint(Breakpoint.MEDIUM);
        setColumnGap(Gap.MEDIUM);
        setPosition(Position.RELATIVE);
    }

    private void initKey(Component key) {
        this.key = new DescriptionList.Term(key);
        this.key.addClassNames(TextColor.SECONDARY);
    }

    private void initValue(Component value) {
        this.value = new DescriptionList.Description(value);
        this.value.addClassName(Margin.Start.NONE);
    }

    /**
     * Determines when the key is positioned on top.
     * Only works with KeyPosition.SIDE. Otherwise, the key is always on top.
     */
    public void setBreakpoint(Breakpoint breakpoint) {
        if (this.breakpoint != null) {
            removeClassNames(this.breakpoint.getClassName());
        }
        this.breakpoint = breakpoint != null ? breakpoint.getFlexRowBreakpoint() : null;
        updateClassNames();
    }

    /**
     * Removes the breakpoint, keeping the current key position at all viewport sizes.
     */
    public void removeBreakpoint() {
        setBreakpoint(null);
    }

    /**
     * Sets whether the key appears beside or above the value.
     */
    public void setKeyPosition(KeyPosition keyPosition) {
        this.keyPosition = keyPosition;
        updateClassNames();
    }

    /**
     * Sets a fixed minimum width for the key.
     */
    public void setKeyWidth(float width, Unit unit) {
        this.key.setMinWidth(width, unit);
        this.key.removeClassNames(Flex.GROW);
    }

    /**
     * Makes the key grow to fill available space.
     */
    public void setKeyWidthFull() {
        this.key.setMinWidth(null);
        this.key.addClassNames(Flex.GROW);
    }

    /**
     * Removes the default horizontal padding.
     */
    public void removeHorizontalPadding() {
        removeClassName(Padding.Horizontal.MEDIUM);
    }

    /**
     * Updates flex direction classes based on key position and breakpoint.
     */
    private void updateClassNames() {
        if (this.keyPosition != null) {
            if (this.keyPosition.equals(KeyPosition.SIDE)) {
                // If there's a breakpoint, we set the flex direction to column
                // because our responsive styles are mobile-first.
                if (this.breakpoint != null) {
                    setFlexDirection(FlexDirection.COLUMN);
                    addClassNames(this.breakpoint.getClassName());
                } else {
                    setFlexDirection(FlexDirection.ROW);
                }
            } else {
                setFlexDirection(FlexDirection.COLUMN);
                if (this.breakpoint != null) {
                    removeClassNames(this.breakpoint.getClassName());
                }
            }
        }
    }

    /**
     * Defines whether the key appears beside or above the value.
     */
    public enum KeyPosition {
        SIDE,
        TOP
    }

}
