package com.example.components;

import com.example.components.nav.Breadcrumb;
import com.example.components.nav.BreadcrumbItem;
import com.example.util.Font;
import com.example.util.HeadingLevel;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.tabs.Tab;
import com.vaadin.flow.component.tabs.Tabs;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.Border;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.Width;

/**
 * A header component for page and section titles with support for prefix, breadcrumb navigation, details, actions, and tabs.
 */
public class Header extends Layout implements HasTheme {

    // Components
    protected Layout row;
    protected Layout actions;
    protected Component heading;
    private Layout prefix;
    private Layout column;
    private Breadcrumb breadcrumb;
    private Layout details;
    private Tabs tabs;
    // Style
    private Font.Size headingFontSize;

    /**
     * Creates a header with a title using H2 as the default heading level.
     */
    public Header(String title) {
        this(title, HeadingLevel.H2);
    }

    /**
     * Creates a header with a title and specified semantic heading level.
     */
    public Header(String title, HeadingLevel level) {
        initStyles();
        initPrefix();
        initBreadcrumb();
        initHeading(title, level);
        initDetails();
        initColumnLayout();
        initActions();
        initRowLayout();
        initTabs();

        add(this.row, this.tabs);
    }

    private void initStyles() {
        addClassNames(Background.BASE, Border.BOTTOM, Width.FULL);
        setBoxSizing(BoxSizing.BORDER);
        setFlexDirection(FlexDirection.COLUMN);
    }

    private void initPrefix() {
        this.prefix = new Layout();
        this.prefix.setVisible(false);
    }

    private void initBreadcrumb() {
        this.breadcrumb = new Breadcrumb();
        this.breadcrumb.setVisible(false);
    }

    private void initDetails() {
        this.details = new Layout();
        this.details.setFlexWrap(FlexWrap.WRAP);
        this.details.setColumnGap(Gap.MEDIUM);
        this.details.setVisible(false);
    }

    private void initHeading(String title, HeadingLevel level) {
        setHeading(title, level);
        setHeadingFontSize(Font.Size.XLARGE);
    }

    private void initColumnLayout() {
        this.column = new Layout(this.breadcrumb, this.heading, this.details);
        this.column.setFlexDirection(FlexDirection.COLUMN);
        this.column.setFlexGrow();
        this.column.setGap(Gap.SMALL);
    }

    private void initActions() {
        this.actions = new Layout();
        this.actions.setGap(Gap.SMALL);
        this.actions.setVisible(false);
    }

    private void initRowLayout() {
        this.row = new Layout(this.prefix, this.column, this.actions);
        this.row.addClassNames(Padding.MEDIUM);
        this.row.setAlignItems(AlignItems.CENTER);
        this.row.setFlexWrap(FlexWrap.WRAP);
        this.row.setGap(Gap.MEDIUM);
    }

    private void initTabs() {
        this.tabs = new Tabs();
        this.tabs.setVisible(false);
    }

    /**
     * Sets the prefix components displayed before the heading.
     */
    public void setPrefix(Component... components) {
        set(this.prefix, components);
    }

    /**
     * Sets the breadcrumb navigation items.
     */
    public void setBreadcrumb(BreadcrumbItem... items) {
        this.breadcrumb.removeAll();
        if (items != null) {
            for (BreadcrumbItem item : items) {
                if (item != null) {
                    this.breadcrumb.add(item);
                }
            }
        }
        this.breadcrumb.setVisible(this.breadcrumb.getComponentCount() > 0);
    }

    /**
     * Sets the heading text and semantic level.
     */
    public void setHeading(String title, HeadingLevel level) {
        Component heading = level.getComponent(title);
        if (this.heading != null) {
            this.column.replace(this.heading, heading);
        }
        this.heading = heading;
    }

    /**
     * Updates the heading text while preserving its current semantic level.
     */
    public void setHeading(String title) {
        this.heading.getElement().setText(title);
    }

    /**
     * Sets the visual font size of the heading.
     */
    public void setHeadingFontSize(Font.Size fontSize) {
        if (this.headingFontSize != null) {
            this.heading.removeClassName(this.headingFontSize.getClassName());
        }
        this.heading.addClassNames(fontSize.getClassName());
        this.headingFontSize = fontSize;
    }

    /**
     * Sets the heading's HTML ID attribute.
     */
    public void setHeadingId(String id) {
        this.heading.setId(id);
    }

    /**
     * Sets the detail components displayed below the heading.
     */
    public void setDetails(Component... components) {
        set(this.details, components);
    }

    /**
     * Sets the action components displayed on the right side.
     */
    public void setActions(Component... components) {
        set(this.actions, components);
    }

    /**
     * Returns the row layout containing the prefix, column, and actions.
     */
    public Layout getRowLayout() {
        return this.row;
    }

    /**
     * Returns the column layout containing the breadcrumb, heading, and details.
     */
    public Layout getColumnLayout() {
        return this.column;
    }

    /**
     * Returns the tabs component for navigation.
     */
    public Tabs getTabs() {
        return tabs;
    }

    /**
     * Sets the navigation tabs displayed below the header.
     */
    public void setTabs(Tab... tabs) {
        this.tabs.removeAll();
        if (tabs != null) {
            for (Tab tab : tabs) {
                if (tab != null) {
                    this.tabs.add(tab);
                }
            }
        }
        boolean empty = this.tabs.getTabCount() == 0;
        this.tabs.setVisible(!empty);
        if (empty) addClassNames(Border.BOTTOM);
        else removeClassNames(Border.BOTTOM);
    }

    /**
     * Utility method for setting components in a layout.
     */
    private void set(Layout layout, Component... components) {
        layout.removeAll();
        layout.add(components);
        layout.setVisible(layout.getComponentCount() > 0);
    }
}
