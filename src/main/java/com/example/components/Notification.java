package com.example.components;

import com.example.theme.InlineNotificationTheme;
import com.example.util.BorderColor;
import com.example.util.Color;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * An inline notification for displaying info, success, or error messages.
 * Features an icon, title, description, and optional action buttons.
 */
// TODO: Needs a new name to avoid clashing with the default.
public class Notification extends Layout implements HasTheme {

    public static final String INLINE_NOTIFICATION = "inline-notification";

    private final Type type;
    private final Layout icon;
    private final Span title;
    private final Layout description;
    private final Layout actions;

    /**
     * Creates a notification with the specified type.
     */
    public Notification(String title, Type type) {
        this.type = type;

        addClassNames(INLINE_NOTIFICATION, Background.BASE, BorderRadius.MEDIUM, Padding.SMALL,
                type.borderColor.getClassName());
        addThemeName(type.theme);
        getElement().setAttribute("role", type.role);
        setGap(Gap.SMALL);

        this.icon = new Layout(type.symbol.create());
        this.icon.addClassNames(Flex.SHRINK_NONE, Height.XSMALL, Margin.Top.XSMALL, Margin.Start.XSMALL, Width.XSMALL,
                type.color.getClassName());
        this.icon.setAlignItems(AlignItems.CENTER);
        this.icon.setJustifyContent(JustifyContent.CENTER);

        this.title = new Span(title);
        this.title.addClassNames(FontWeight.SEMIBOLD);

        this.description = new Layout();
        this.description.addClassNames(FontSize.SMALL, TextColor.SECONDARY);
        this.description.setFlexDirection(FlexDirection.COLUMN);
        this.description.setVisible(false);

        Layout column = new Layout(this.title, this.description);
        column.addClassNames(Margin.Vertical.XSMALL);
        column.setFlexDirection(FlexDirection.COLUMN);
        column.setFlexGrow();
        column.setGap(Gap.XSMALL);

        this.actions = new Layout();
        this.actions.setGap(Gap.SMALL);
        this.actions.setVisible(false);

        Layout row = new Layout(column, this.actions);
        row.setFlexGrow();
        row.setFlexWrap(FlexWrap.WRAP);
        row.setGap(Gap.XSMALL);

        add(this.icon, row);
    }

    /**
     * Creates an info notification.
     */
    public Notification(String title) {
        this(title, Type.INFO);
    }

    /**
     * Creates an info notification with text description.
     */
    public Notification(String title, String description) {
        this(title, description, Type.INFO);
    }

    /**
     * Creates a notification with text description.
     */
    public Notification(String title, String description, Type type) {
        this(title, new Text(description), type);
    }

    /**
     * Creates an info notification with component description.
     */
    public Notification(String title, Component description) {
        this(title, description, Type.INFO);
    }

    /**
     * Creates a notification with component description.
     */
    public Notification(String title, Component description, Type type) {
        this(title, type);
        setDescription(description);
    }

    /**
     * Applies a border around the entire notification.
     */
    public void setBorder(boolean border) {
        setClassName(Border.ALL, border);
    }

    /**
     * Applies a colored accent border on the start edge of the notification.
     * The border appears on the left in LTR layouts and right in RTL layouts.
     */
    public void setAccentBorder(boolean border) {
        setThemeName(InlineNotificationTheme.ACCENT_BORDER, border);
        this.icon.setClassName(Margin.Start.XSMALL, !border);
    }

    /**
     * Sets the text color for both the title and description.
     * Overrides the default secondary color for the description.
     */
    public void setTextColor(Color.Text color) {
        this.description.removeClassName(TextColor.SECONDARY);

        this.title.addClassNames(color.getClassName());
        this.description.addClassNames(color.getClassName());
    }

    /**
     * Sets the notification title text.
     */
    public void setTitle(String text) {
        this.title.setText(text);
    }

    /**
     * Sets the description content components.
     * Automatically hidden when no components are provided.
     */
    public void setDescription(Component... components) {
        this.description.setContent(components);
    }

    /**
     * Sets the action buttons or components.
     * Buttons are automatically themed to match the notification type.
     */
    public void setActions(Component... components) {
        this.actions.setContent(components);
        this.actions.getChildren().forEach(component -> {
            if (component instanceof Button button) {
                themeButton(button);
            }
        });
    }

    private void themeButton(Button button) {
        button.addClassNames(Margin.Vertical.NONE);
        button.addThemeVariants(ButtonVariant.LUMO_TERTIARY);
        if (this.type.buttonVariant != null) {
            button.addThemeVariants(this.type.buttonVariant);
        }
    }

    /**
     * Notification type that determines the icon, color scheme, and accessibility role.
     */
    public enum Type {
        INFO(InlineNotificationTheme.INFO, "status", MaterialSymbol.INFO, Color.Text.PRIMARY, BorderColor.PRIMARY_50,
                null),
        SUCCESS(InlineNotificationTheme.SUCCESS, "status", MaterialSymbol.CHECK, Color.Text.SUCCESS,
                BorderColor.SUCCESS_50, ButtonVariant.LUMO_SUCCESS),
        ERROR(InlineNotificationTheme.ERROR, "alert", MaterialSymbol.ERROR, Color.Text.ERROR, BorderColor.ERROR_50,
                ButtonVariant.LUMO_ERROR);

        private final String theme;
        private final String role;
        private final MaterialSymbol symbol;
        private final Color.Text color;
        private final BorderColor borderColor;
        private final ButtonVariant buttonVariant;

        Type(String theme, String role, MaterialSymbol symbol, Color.Text color, BorderColor borderColor,
             ButtonVariant buttonVariant) {
            this.theme = theme;
            this.role = role;
            this.symbol = symbol;
            this.color = color;
            this.borderColor = borderColor;
            this.buttonVariant = buttonVariant;
        }
    }
}
