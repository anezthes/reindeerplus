package com.example.components;

import com.example.theme.InputGroupTheme;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.theme.lumo.LumoUtility.MinWidth;

/**
 * Visually groups related fields and buttons into a single control, either side by side (default) or stacked.
 */
public class InputGroup extends Layout implements HasTheme {

    public static final String INPUT_GROUP = "input-group";

    public InputGroup(Component... components) {
        super(components);
        addClassName(INPUT_GROUP);
        setFlexDirection(FlexDirection.ROW);

        for (Component component : components) {
            component.addClassNames(MinWidth.NONE);
        }
    }

    /**
     * Sets the direction of the group. {@link FlexDirection#COLUMN} stacks the components, which also applies the
     * {@link InputGroupTheme#VERTICAL} theme variant so that the borders and corners are joined accordingly.
     */
    @Override
    public void setFlexDirection(FlexDirection flexDirection) {
        super.setFlexDirection(flexDirection);
        boolean vertical = flexDirection == FlexDirection.COLUMN;
        setThemeName(InputGroupTheme.VERTICAL, vertical);
        setAlignItems(vertical ? AlignItems.STRETCH : AlignItems.BASELINE);
    }
}
