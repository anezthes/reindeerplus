package com.example.components;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

public class Preview extends Layout {

    public Preview(Component... components) {
        super(components);
        initStyles();
    }

    private void initStyles() {
        addClassNames(Background.CONTRAST_5, BorderRadius.MEDIUM, Padding.LARGE);
        setBoxSizing(BoxSizing.BORDER);
        setFlexDirection(FlexDirection.COLUMN);
        setGap(Gap.MEDIUM);
    }

}
