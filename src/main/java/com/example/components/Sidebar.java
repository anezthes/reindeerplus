package com.example.components;

import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Footer;
import com.vaadin.flow.component.html.H2;
import com.vaadin.flow.component.html.Header;
import com.vaadin.flow.component.html.Section;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A fixed sidebar panel that slides in from the right edge of the viewport.
 * Features a header with title, optional description, close button, content area, and footer with actions.
 */
public class Sidebar extends Section implements HasTheme {

    private Header header;
    private Layout content;
    private Footer footer;

    /**
     * Creates a sidebar with a title and content components.
     */
    public Sidebar(String title, Component... components) {
        this(title, null, components);
    }

    /**
     * Creates a sidebar with a title, description, and content components.
     * The sidebar is initially closed and can be opened with the open() method.
     */
    public Sidebar(String title, String description, Component... components) {
        initStyles();
        initHeader(title, description);
        initContent(components);
        initFooter();

        add(this.header, this.content, this.footer);
        close();
    }

    private void initStyles() {
        addClassNames(Background.BASE, BoxShadow.MEDIUM, Display.FLEX, FlexDirection.COLUMN, Overflow.HIDDEN,
                Position.FIXED, Position.Bottom.NONE, Position.End.NONE, Position.Top.NONE, Transition.ALL, ZIndex.XSMALL);
        setMaxWidth(100, Unit.PERCENTAGE);
        setWidth(480, Unit.PIXELS);
    }

    private void initHeader(String title, String description) {
        H2 h2 = new H2(title);
        h2.addClassNames(FontSize.XLARGE);

        Layout layout = new Layout(h2);
        layout.setFlexDirection(Layout.FlexDirection.COLUMN);
        layout.setGap(Layout.Gap.SMALL);

        if (description != null) {
            layout.add(new Span(description, FontSize.SMALL, TextColor.SECONDARY));
        }

        Button close = new Button(MaterialSymbol.CLOSE.create(), e -> close());
        close.addClassNames(Margin.Vertical.NONE);
        close.addThemeVariants(ButtonVariant.LUMO_TERTIARY);
        close.setAriaLabel("Close sidebar");
        close.setTooltipText("Close sidebar");

        this.header = new Header(layout, close);
        this.header.addClassNames(Border.BOTTOM, Display.FLEX, JustifyContent.BETWEEN,
                Padding.End.MEDIUM, Padding.Start.LARGE, Padding.Vertical.MEDIUM);

        if (description == null) {
            this.header.addClassNames(AlignItems.CENTER);
        }
    }

    private void initContent(Component... components) {
        this.content = new Layout(components);
        this.content.addClassNames(Flex.GROW, Padding.Bottom.MEDIUM, Padding.Horizontal.LARGE, Padding.Top.SMALL);
        this.content.setFlexDirection(Layout.FlexDirection.COLUMN);
    }

    private void initFooter() {
        Button save = new Button("Save");
        save.addThemeVariants(ButtonVariant.LUMO_PRIMARY);

        Button cancel = new Button("Cancel");

        this.footer = new Footer(cancel, save);
        this.footer.addClassNames(Background.CONTRAST_5, Display.FLEX, Gap.SMALL, JustifyContent.END,
                Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
    }

    /**
     * Closes the sidebar by sliding it off-screen.
     * Disables interaction and marks the element as inert for accessibility.
     */
    // TODO: Refocus the component that opened the sidebar after closing
    public void close() {
        getStyle().set("translate", "100%");
        setEnabled(false);
        getElement().setAttribute("inert", true);
    }

    /**
     * Opens the sidebar by sliding it into view.
     * Enables interaction and removes the inert attribute.
     */
    public void open() {
        getStyle().set("translate", "0");
        setEnabled(true);
        getElement().removeAttribute("inert");
    }

    /**
     * Adds a theme variant to the sidebar header.
     */
    public void addHeaderThemeName(String theme) {
        this.header.getElement().getThemeList().add(theme);
    }

    /**
     * Removes a theme variant from the sidebar header.
     */
    public void removeHeaderThemeName(String theme) {
        this.header.getElement().getThemeList().remove(theme);
    }

    /**
     * Returns the content layout where main sidebar content is placed.
     */
    public Layout getContent() {
        return this.content;
    }

    /**
     * Returns the footer element containing action buttons.
     */
    public Footer getFooter() {
        return this.footer;
    }
}
