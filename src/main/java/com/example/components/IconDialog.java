package com.example.components;

import com.example.util.Color;
import com.example.util.Size;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.dialog.Dialog;
import com.vaadin.flow.component.html.H2;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A dialog that displays an icon along with a title and message.
 * Supports configurable icon theme, size, and position.
 */
public class IconDialog extends Dialog {

    private Layout layout;
    private Layout iconLayout;
    private Span icon;
    private H2 h2;
    private Layout textLayout;
    private Color.Background background;
    private Color.Text color;

    /**
     * Creates a dialog with an icon, title, and message.
     */
    public IconDialog(MaterialSymbol symbol, String title, String message) {
        initIcon(symbol);
        initTitle(title);
        initMessage(message);
        initMainLayout();
        initFooter();

        // Defaults
        setIconPosition(Position.START);
        setIconTheme(Theme.PRIMARY);
    }

    private void initIcon(MaterialSymbol symbol) {
        this.icon = symbol.create();

        this.iconLayout = new Layout(this.icon);
        this.iconLayout.addClassNames(BorderRadius.FULL, Flex.SHRINK_NONE);
        this.iconLayout.setAlignItems(Layout.AlignItems.CENTER);
        this.iconLayout.setJustifyContent(Layout.JustifyContent.CENTER);
    }

    private void initTitle(String title) {
        this.h2 = new H2(title);
        this.h2.addClassNames(FontSize.MEDIUM);
    }

    private void initMessage(String message) {
        this.textLayout = new Layout(this.h2, new Span(message, FontSize.SMALL, TextColor.SECONDARY));
        this.textLayout.setFlexDirection(Layout.FlexDirection.COLUMN);
        this.textLayout.setGap(Layout.Gap.SMALL);
    }

    private void initMainLayout() {
        this.layout = new Layout(this.iconLayout, this.textLayout);
        add(this.layout);
    }

    private void initFooter() {
        Button ok = new Button("OK");
        ok.addThemeVariants(ButtonVariant.LUMO_PRIMARY);

        Button cancel = new Button("Cancel");

        getFooter().add(cancel, ok);
    }

    /**
     * Sets the dialog's theme by adjusting the icon's background and color.
     */
    public void setIconTheme(Theme theme) {
        switch (theme) {
            case PRIMARY:
                setIconBackgroundColor(Color.Background.PRIMARY_10);
                setIconTextColor(Color.Text.PRIMARY);
                break;
            case SUCCESS:
                setIconBackgroundColor(Color.Background.SUCCESS_10);
                setIconTextColor(Color.Text.SUCCESS);
                break;
            case ERROR:
                setIconBackgroundColor(Color.Background.ERROR_10);
                setIconTextColor(Color.Text.ERROR);
                break;
        }
    }

    /**
     * Sets the icon's background color.
     */
    private void setIconBackgroundColor(Color.Background background) {
        if (this.background != null) this.iconLayout.removeClassNames(this.background.getClassName());
        this.iconLayout.addClassNames(background.getClassName());
        this.background = background;
    }

    /**
     * Sets the icon's color.
     */
    private void setIconTextColor(Color.Text color) {
        if (this.color != null) this.icon.removeClassNames(this.color.getClassName());
        this.icon.addClassNames(color.getClassName());
        this.color = color;
    }

    /**
     * Sets the icon's position and updates the layout accordingly.
     */
    public void setIconPosition(Position position) {
        switch (position) {
            case START:
                setIconSize(Size.MEDIUM);
                this.textLayout.removeClassNames(TextAlignment.CENTER);
                this.layout.setAlignItems(Layout.AlignItems.START);
                this.layout.setFlexDirection(Layout.FlexDirection.ROW);
                this.layout.setGap(Layout.Gap.MEDIUM);
                break;
            case TOP:
                setIconSize(Size.LARGE);
                this.textLayout.addClassNames(TextAlignment.CENTER);
                this.layout.setAlignItems(Layout.AlignItems.CENTER);
                this.layout.setFlexDirection(Layout.FlexDirection.COLUMN);
                this.layout.setGap(Layout.Gap.LARGE);
                break;
        }
    }

    /**
     * Sets the icon's size.
     */
    private void setIconSize(String size) {
        if (size.equals(Size.MEDIUM)) {
            this.icon.addClassNames(IconSize.SMALL);
            this.iconLayout.addClassNames(Height.MEDIUM, Width.MEDIUM);
            this.iconLayout.removeClassNames(Height.LARGE, Width.LARGE);

        } else if (size.equals(Size.LARGE)) {
            this.icon.addClassNames(IconSize.MEDIUM);
            this.iconLayout.addClassNames(Height.LARGE, Width.LARGE);
            this.iconLayout.removeClassNames(Height.MEDIUM, Width.MEDIUM);
        }
    }

    public enum Position {
        START, TOP
    }

    public enum Theme {
        PRIMARY, SUCCESS, ERROR
    }

}
