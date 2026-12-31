package com.example.components;

import com.vaadin.flow.component.Text;

/**
 * Convenience class for creating menu items with icons.
 */
public class Item extends Layout {

    public Item(String text, MaterialSymbol symbol, String... classNames) {
        initStyles();
        add(symbol.create(classNames), new Text(text));
    }

    private void initStyles() {
        setAlignItems(AlignItems.CENTER);
        setGap(Gap.SMALL);
    }
}
