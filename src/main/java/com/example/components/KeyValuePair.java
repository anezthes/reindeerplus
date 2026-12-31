package com.example.components;

import com.example.util.Breakpoint;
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
 * Meant to be placed in a {@link KeyValuePairs} container, which provides the description list itself.
 */
public class KeyValuePair extends Layout {

    private final DescriptionList.Term key;
    private final DescriptionList.Description value;
    private Breakpoint breakpoint = Breakpoint.MEDIUM;
    private KeyPosition keyPosition = KeyPosition.SIDE;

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
        addClassNames(Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(AlignItems.BASELINE);
        setColumnGap(Gap.MEDIUM);
        setPosition(Position.RELATIVE);

        this.key = new DescriptionList.Term(key);
        this.key.addClassNames(TextColor.SECONDARY);

        this.value = new DescriptionList.Description(value);
        this.value.addClassName(Margin.Start.NONE);

        add(this.key, this.value);

        setKeyWidth(25, Unit.PERCENTAGE);
        updateFlexDirection();
    }

    /**
     * Sets the breakpoint below which the key is positioned on top.
     * Only applies to {@link KeyPosition#SIDE}; otherwise the key is always on top.
     */
    public void setBreakpoint(Breakpoint breakpoint) {
        this.breakpoint = breakpoint;
        updateFlexDirection();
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
        updateFlexDirection();
    }

    /**
     * Sets a fixed minimum width for the key.
     */
    public void setKeyWidth(float width, Unit unit) {
        this.key.setMinWidth(width, unit);
        this.key.removeClassName(Flex.GROW);
    }

    /**
     * Makes the key grow to fill available space.
     */
    public void setKeyWidthFull() {
        this.key.setMinWidth(null);
        this.key.addClassName(Flex.GROW);
    }

    /**
     * Removes the default horizontal padding.
     */
    public void removeHorizontalPadding() {
        removeClassName(Padding.Horizontal.MEDIUM);
    }

    private void updateFlexDirection() {
        removeResponsiveFlexDirection();
        if (this.keyPosition == KeyPosition.TOP) {
            setFlexDirection(FlexDirection.COLUMN);
        } else if (this.breakpoint == null) {
            setFlexDirection(FlexDirection.ROW);
        } else {
            // The responsive styles are mobile-first: stack by default, side by side from the breakpoint up
            setFlexDirection(FlexDirection.COLUMN);
            setFlexDirection(this.breakpoint, FlexDirection.ROW);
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
