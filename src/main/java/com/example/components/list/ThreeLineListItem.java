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
 * A list item with a prefix, primary and secondary content and a suffix on the first row, and longer content below.
 * Empty slots are hidden.
 */
public class ThreeLineListItem extends com.vaadin.flow.component.html.ListItem implements HasLayoutStyles {

    private final Layout prefix;
    private final Layout primary;
    private final Layout secondary;
    private final Layout suffix;
    private final Layout content;

    public ThreeLineListItem() {
        addClassNames(Background.BASE, Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        setDisplay(Layout.Display.FLEX);
        setFlexDirection(Layout.FlexDirection.COLUMN);

        this.prefix = new Layout();
        this.prefix.setVisible(false);

        this.primary = new Layout();
        this.primary.setAlignItems(Layout.AlignItems.CENTER);
        this.primary.setGap(Layout.Gap.SMALL);
        this.primary.setVisible(false);

        this.secondary = new Layout();
        this.secondary.addClassNames(FontSize.SMALL, TextColor.SECONDARY);
        this.secondary.setVisible(false);

        Layout column = new Layout(this.primary, this.secondary);
        column.addClassNames(Padding.Top.XSMALL);
        column.setFlexDirection(Layout.FlexDirection.COLUMN);
        column.setFlexGrow();

        this.suffix = new Layout();
        this.suffix.setAlignItems(Layout.AlignItems.CENTER);
        this.suffix.setGap(Layout.Gap.SMALL);
        this.suffix.setVisible(false);

        Layout row = new Layout(this.prefix, column, this.suffix);
        row.setAlignItems(Layout.AlignItems.CENTER);
        row.setColumnGap(Layout.Gap.MEDIUM);
        row.setFlexWrap(Layout.FlexWrap.WRAP);
        row.setRowGap(Layout.Gap.SMALL);

        this.content = new Layout();
        this.content.addClassNames(Padding.Bottom.XSMALL);
        this.content.setVisible(false);

        add(row, this.content);
    }

    public ThreeLineListItem(Component prefix, String primary, String secondary, String content, Component suffix) {
        this(prefix, new Text(primary), new Text(secondary), new Text(content), suffix);
    }

    public ThreeLineListItem(Component prefix, Component primary, Component secondary, Component content, Component suffix) {
        this();
        setPrefix(prefix);
        setPrimary(primary);
        setSecondary(secondary);
        setSuffix(suffix);
        setContent(content);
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

    /**
     * Sets the content.
     */
    public void setContent(Component... components) {
        this.content.setContent(components);
    }

    /**
     * Sets the content.
     */
    public void setContent(String text) {
        setContent(new Text(text));
    }

    /**
     * Limits the content to the given number of lines.
     */
    @Override
    public void setLineClamp(Layout.LineClamp lineClamp) {
        this.content.setLineClamp(lineClamp);
    }

}
