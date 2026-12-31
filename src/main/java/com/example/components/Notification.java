package com.example.components;

import com.example.util.BorderColor;
import com.example.util.Color;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasTheme;
import com.vaadin.flow.component.Text;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.component.html.Span;
import com.vaadin.flow.theme.lumo.LumoUtility.*;

/**
 * A notification component for displaying info, success, or error messages.
 * Features an icon, title, description, and optional action buttons.
 */
// TODO: Needs a new name to avoid clashing with the default.
public class Notification extends Layout implements HasTheme {

    private Span title;
    private Div description;
    private Layout actions;
    private BorderColor borderColor;
    private Type type;
    private Layout icon;
    private Layout column;
    private Layout row;

    /**
     * Creates a notification with the specified type.
     */
    public Notification(String title, Type type) {
        initStyles();
        initIcon();
        initTitle(title);
        initDescription();
        initColumn();
        initActions();
        initRow();

        add(this.icon, this.row);

        setType(type);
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
        this(title, Type.INFO);
        setDescription(new Text(description));
    }

    /**
     * Creates a notification with text description.
     */
    public Notification(String title, String description, Type type) {
        this(title, type);
        setDescription(new Text(description));
    }

    /**
     * Creates an info notification with component description.
     */
    public Notification(String title, Component description) {
        this(title, Type.INFO);
        setDescription(description);
    }

    /**
     * Creates a notification with component description.
     */
    public Notification(String title, Component description, Type type) {
        this(title, type);
        setDescription(description);
    }

    private void initStyles() {
        addClassNames(Background.BASE, BorderRadius.MEDIUM, Padding.SMALL);
        setGap(Gap.SMALL);
    }

    private void initIcon() {
        this.icon = new Layout();
        this.icon.addClassNames(Flex.SHRINK_NONE, Height.XSMALL, Margin.Top.XSMALL, Margin.Start.XSMALL, Width.XSMALL);
        this.icon.setAlignItems(AlignItems.CENTER);
        this.icon.setJustifyContent(JustifyContent.CENTER);
    }

    private void initTitle(String title) {
        this.title = new Span(title);
        this.title.addClassNames(FontWeight.SEMIBOLD);
    }

    private void initDescription() {
        this.description = new Div();
        this.description.addClassNames(FontSize.SMALL, TextColor.SECONDARY);
        this.description.setVisible(false);
    }

    private void initColumn() {
        this.column = new Layout(this.title, this.description);
        this.column.addClassNames(Margin.Vertical.XSMALL);
        this.column.setFlexDirection(FlexDirection.COLUMN);
        this.column.setFlexGrow();
        this.column.setGap(Gap.XSMALL);
    }

    private void initActions() {
        this.actions = new Layout();
        this.actions.setGap(Gap.SMALL);
        this.actions.setVisible(false);
    }

    private void initRow() {
        this.row = new Layout(this.column, this.actions);
        this.row.setFlexGrow();
        this.row.setFlexWrap(FlexWrap.WRAP);
        this.row.setGap(Gap.XSMALL);
    }

    /**
     * Applies a border around the entire notification.
     */
    public void setBorder(boolean border) {
        if (border) {
            addClassNames(Border.ALL);
        } else {
            removeClassNames(Border.ALL);
        }
    }

    /**
     * Applies a colored accent border on the start edge of the notification.
     * The border appears on the left in LTR layouts and right in RTL layouts.
     */
    public void setAccentBorder(boolean border) {
        if (border) {
            getStyle().setBorderLeft("var(--lumo-space-xs) solid var(--lumo-utility-border-color)");
            this.icon.removeClassName(Margin.Start.XSMALL);
        } else {
            getStyle().remove("border-left");
            this.icon.addClassName(Margin.Start.XSMALL);
        }
    }

    /**
     * Sets the border color.
     */
    private void setBorderColor(BorderColor borderColor) {
        if (this.borderColor != null) {
            removeClassNames(this.borderColor.getClassName());
        }
        addClassNames(borderColor.getClassName());
        this.borderColor = borderColor;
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
     * Sets the type (info, success or error).
     */
    private void setType(Type type) {
        this.type = type;
        switch (type) {
            case SUCCESS:
                setBorderColor(BorderColor.SUCCESS_50);
                getElement().setAttribute("role", "status");
                getStyle().set("background-image", "linear-gradient(var(--lumo-success-color-10pct), var(--lumo-success-color-10pct))");
                setIcon(MaterialSymbol.CHECK, Color.Text.SUCCESS);
                break;
            case ERROR:
                setBorderColor(BorderColor.ERROR_50);
                getElement().setAttribute("role", "alert");
                getStyle().set("background-image", "linear-gradient(var(--lumo-error-color-10pct), var(--lumo-error-color-10pct))");
                setIcon(MaterialSymbol.ERROR, Color.Text.ERROR);
                break;
            case INFO:
            default:
                setBorderColor(BorderColor.PRIMARY_50);
                getElement().setAttribute("role", "status");
                getStyle().set("background-image", "linear-gradient(var(--lumo-primary-color-10pct), var(--lumo-primary-color-10pct))");
                setIcon(MaterialSymbol.INFO, Color.Text.PRIMARY);
                break;
        }
    }

    /**
     * Sets the icon displayed at the start of the notification using the specified color.
     */
    private void setIcon(MaterialSymbol symbol, Color.Text color) {
        this.icon.removeAll();
        this.icon.add(symbol.create());
        this.icon.addClassNames(color.getClassName());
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
        this.description.removeAll();
        if (components != null) {
            for (Component component : components) {
                if (component != null) {
                    this.description.add(component);
                }
            }
        }
        this.description.setVisible(this.description.getComponentCount() > 0);
    }

    /**
     * Sets the action buttons or components.
     * Buttons are automatically themed to match the notification type.
     */
    public void setActions(Component... components) {
        this.actions.removeAll();
        if (components != null) {
            for (Component component : components) {
                if (component != null) {
                    if (component instanceof Button) {
                        themeButton((Button) component);
                    }
                    this.actions.add(component);
                }
            }
        }
        this.actions.setVisible(this.actions.getComponentCount() > 0);
    }

    private void themeButton(Button button) {
        if (this.type.equals(Type.SUCCESS)) {
            button.addThemeVariants(ButtonVariant.LUMO_SUCCESS);
        } else if (this.type.equals(Type.ERROR)) {
            button.addThemeVariants(ButtonVariant.LUMO_ERROR);
        }
        button.addClassNames(Margin.Vertical.NONE);
        button.addThemeVariants(ButtonVariant.LUMO_TERTIARY);
    }

    /**
     * Notification type that determines the icon, color scheme, and accessibility role.
     */
    public enum Type {
        INFO, SUCCESS, ERROR
    }
}
