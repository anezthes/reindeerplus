package com.example.components.list;

import com.example.components.HasLayoutStyles;
import com.example.components.Layout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

/**
 * A list item with a prefix, primary and secondary content, and a suffix. Empty slots are hidden.
 */
public class ListItem extends com.vaadin.flow.component.html.ListItem implements HasLayoutStyles {

    protected final Layout prefix;
    protected final Layout column;
    protected final Layout primary;
    protected final Layout secondary;
    protected final Layout suffix;

    public ListItem() {
        addClassNames(Background.BASE, Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        setAlignItems(Layout.AlignItems.CENTER);
        setDisplay(Layout.Display.FLEX);
        setGap(Layout.Gap.MEDIUM);
        setPosition(Layout.Position.RELATIVE);

        this.prefix = new Layout();
        this.prefix.setVisible(false);

        this.primary = new Layout();
        this.primary.setAlignItems(Layout.AlignItems.CENTER);
        this.primary.setGap(Layout.Gap.SMALL);
        this.primary.setVisible(false);

        this.secondary = new Layout();
        this.secondary.addClassNames(FontSize.SMALL, TextColor.SECONDARY);
        this.secondary.setVisible(false);

        this.column = new Layout(this.primary, this.secondary);
        this.column.addClassNames(Padding.Vertical.XSMALL);
        this.column.setFlexDirection(Layout.FlexDirection.COLUMN);
        this.column.setFlexGrow();

        this.suffix = new Layout();
        this.suffix.setGap(Layout.Gap.SMALL);
        this.suffix.setVisible(false);

        add(this.prefix, this.column, this.suffix);
    }

    public ListItem(String primary, String secondary) {
        this(null, new Text(primary), new Text(secondary), null);
    }

    public ListItem(Component primary, Component secondary) {
        this(null, primary, secondary, null);
    }

    public ListItem(Component prefix, String primary, String secondary) {
        this(prefix, new Text(primary), new Text(secondary), null);
    }

    public ListItem(String primary, String secondary, Component suffix) {
        this(null, new Text(primary), new Text(secondary), suffix);
    }

    public ListItem(Component prefix, String primary, String secondary, Component suffix) {
        this(prefix, new Text(primary), new Text(secondary), suffix);
    }

    public ListItem(Component prefix, Component primary, Component secondary, Component suffix) {
        this();
        setPrefix(prefix);
        setPrimary(primary);
        setSecondary(secondary);
        setSuffix(suffix);
    }

    /**
     * Sets the prefix.
     */
    public void setPrefix(Component... components) {
        this.prefix.setContent(components);
    }

    /**
     * Sets the primary content.
     */
    public void setPrimary(Component... components) {
        this.primary.setContent(components);
    }

    /**
     * Sets the primary content.
     */
    public void setPrimary(String text) {
        setPrimary(new Text(text));
    }

    /**
     * Sets the secondary content.
     */
    public void setSecondary(Component... components) {
        this.secondary.setContent(components);
    }

    /**
     * Sets the secondary content.
     */
    public void setSecondary(String text) {
        setSecondary(new Text(text));
    }

    /**
     * Sets the suffix.
     */
    public void setSuffix(Component... components) {
        this.suffix.setContent(components);
    }

}
