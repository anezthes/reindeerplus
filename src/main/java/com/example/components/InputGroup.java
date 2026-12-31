package com.example.components;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.theme.lumo.LumoUtility.MinWidth;

/**
 * Convenience class for visually grouping related fields and buttons.
 */
public class InputGroup extends Layout {

    public static final String INPUT_GROUP = "input-group";

    public InputGroup(Component... components) {
        super(components);
        initStyles();

        for (Component component : components) {
            component.addClassNames(MinWidth.NONE);
        }
    }

    private void initStyles() {
        addClassName(INPUT_GROUP);
        setFlexDirection(FlexDirection.ROW);
    }

    @Override
    public void setFlexDirection(FlexDirection flexDirection) {
        super.setFlexDirection(flexDirection);
        if (flexDirection.equals(FlexDirection.COLUMN)) {
            setAlignItems(AlignItems.STRETCH);
        } else {
            setAlignItems(AlignItems.BASELINE);
        }
    }
}
