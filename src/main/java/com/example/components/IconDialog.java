package com.example.components;

import com.example.util.Color;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.dialog.Dialog;
import com.vaadin.flow.component.html.H2;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A dialog that displays an icon along with a title and message.
 * Supports configurable icon theme and position.
 */
public class IconDialog extends Dialog {

    private final Span icon;
    private final Layout iconLayout;
    private final Layout textLayout;
    private final Layout layout;

    /**
     * Creates a dialog with an icon, title, and message.
     */
    public IconDialog(MaterialSymbol symbol, String title, String message) {
        this.icon = symbol.create();

        this.iconLayout = new Layout(this.icon);
        this.iconLayout.addClassNames(BorderRadius.FULL, Flex.SHRINK_NONE);
        this.iconLayout.setAlignItems(Layout.AlignItems.CENTER);
        this.iconLayout.setJustifyContent(Layout.JustifyContent.CENTER);

        H2 h2 = new H2(title);
        h2.addClassNames(FontSize.MEDIUM);

        this.textLayout = new Layout(h2, new Span(message, FontSize.SMALL, TextColor.SECONDARY));
        this.textLayout.setFlexDirection(Layout.FlexDirection.COLUMN);
        this.textLayout.setGap(Layout.Gap.SMALL);

        this.layout = new Layout(this.iconLayout, this.textLayout);
        add(this.layout);

        Button ok = new Button("OK");
        ok.addThemeVariants(ButtonVariant.LUMO_PRIMARY);
        getFooter().add(new Button("Cancel"), ok);

        setIconPosition(Position.START);
        setIconTheme(Theme.PRIMARY);
    }

    /**
     * Sets the dialog's theme by adjusting the icon's background and color.
     */
    public void setIconTheme(Theme theme) {
        UtilityClass.set(this.iconLayout, theme.background);
        UtilityClass.set(this.icon, theme.color);
    }

    /**
     * Sets the icon's position. An icon at the top is larger and the text is centered below it.
     */
    public void setIconPosition(Position position) {
        boolean top = position == Position.TOP;

        this.icon.setClassName(IconSize.SMALL, !top);
        this.icon.setClassName(IconSize.MEDIUM, top);
        this.iconLayout.setClassName(Height.MEDIUM, !top);
        this.iconLayout.setClassName(Width.MEDIUM, !top);
        this.iconLayout.setClassName(Height.LARGE, top);
        this.iconLayout.setClassName(Width.LARGE, top);

        this.textLayout.setClassName(TextAlignment.CENTER, top);

        this.layout.setAlignItems(top ? Layout.AlignItems.CENTER : Layout.AlignItems.START);
        this.layout.setFlexDirection(top ? Layout.FlexDirection.COLUMN : Layout.FlexDirection.ROW);
        this.layout.setGap(top ? Layout.Gap.LARGE : Layout.Gap.MEDIUM);
    }

    public enum Position {
        START, TOP
    }

    public enum Theme {
        PRIMARY(Color.Background.PRIMARY_10, Color.Text.PRIMARY),
        SUCCESS(Color.Background.SUCCESS_10, Color.Text.SUCCESS),
        ERROR(Color.Background.ERROR_10, Color.Text.ERROR);

        private final Color.Background background;
        private final Color.Text color;

        Theme(Color.Background background, Color.Text color) {
            this.background = background;
            this.color = color;
        }
    }

}
