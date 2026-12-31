package com.example.views.components;

import com.example.components.IconDialog;
import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.theme.DialogTheme;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.dialog.Dialog;
import com.vaadin.flow.component.html.H2;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;
import com.vaadin.flow.theme.lumo.LumoUtility.TextAlignment;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

@PageTitle("Dialogs")
@Route(value = "dialogs", layout = MainLayout.class)
public class DialogsView extends ComponentView {

    public DialogsView() {
        addClassNames(AlignItems.START);

        addH2("Icon");
        add(createButtons(
                new Button("Left-icon dialog", e -> createLeftIconDialog().open()),
                new Button("Top-icon dialog", e -> createTopIconDialog().open())
        ));

        addH2("Alert");
        add(createButtons(
                new Button("Alert dialog", e -> createAlertDialog().open()),
                new Button("Centered alert dialog", e -> createCenteredAlertDialog().open()),
                new Button("Destructive alert dialog", e -> createDestructiveAlertDialog().open())
        ));

        addH2("Theme: drawer");
        add(createButtons(
                new Button("Top", e -> createDrawer(DialogTheme.DRAWER_TOP).open()),
                new Button("End", e -> createDrawer(DialogTheme.DRAWER_END).open()),
                new Button("Bottom", e -> createDrawer(DialogTheme.DRAWER_BOTTOM).open()),
                new Button("Start", e -> createDrawer(DialogTheme.DRAWER_START).open())
        ));
    }

    private Component createButtons(Button... buttons) {
        Layout layout = new Layout(buttons);
        layout.setFlexWrap(Layout.FlexWrap.WRAP);
        layout.setGap(Layout.Gap.SMALL);
        return layout;
    }

    private Dialog createLeftIconDialog() {
        IconDialog dialog = new IconDialog(
                MaterialSymbol.CHECK,
                "Zippity doo dah",
                "Your wibbly-wobbly task has been triumphantly accomplished, leaving everyone flabbergasted!"
        );
        dialog.setIconTheme(IconDialog.Theme.SUCCESS);
        dialog.setWidth(480, Unit.PIXELS);
        return dialog;
    }

    private Dialog createTopIconDialog() {
        IconDialog dialog = new IconDialog(
                MaterialSymbol.INFO,
                "Zippity doo dah",
                "Your wibbly-wobbly task has been triumphantly accomplished, leaving everyone flabbergasted!"
        );
        dialog.setIconPosition(IconDialog.Position.TOP);
        dialog.setIconTheme(IconDialog.Theme.PRIMARY);
        dialog.setWidth(400, Unit.PIXELS);
        return dialog;
    }

    private Dialog createAlertDialog() {
        Dialog dialog = createAlertDialog("Discard unsaved changes?",
                "Anything you have written since the last save will be lost.", false);
        dialog.setMaxWidth(24, Unit.REM);

        Button discard = new Button("Discard", e -> dialog.close());
        discard.addThemeVariants(ButtonVariant.LUMO_PRIMARY);
        dialog.getFooter().add(new Button("Keep editing", e -> dialog.close()), discard);

        return dialog;
    }

    private Dialog createCenteredAlertDialog() {
        Dialog dialog = createAlertDialog("Turn on location access?",
                "Nearby results only show up while location access is on. You can turn it off again at any time.",
                true);
        dialog.setMaxWidth(20, Unit.REM);

        Button turnOn = new Button("Turn on", e -> dialog.close());
        turnOn.addThemeVariants(ButtonVariant.LUMO_PRIMARY);
        dialog.getFooter().add(createEqualWidthActions(new Button("Not now", e -> dialog.close()), turnOn));

        return dialog;
    }

    private Dialog createDestructiveAlertDialog() {
        Dialog dialog = createAlertDialog("Delete this workspace?",
                "Everything inside it will be deleted for everyone.", true,
                MaterialSymbol.ERROR.create(Background.ERROR_10, BorderRadius.LARGE, Margin.Bottom.MEDIUM,
                        Padding.SMALL, TextColor.ERROR));
        dialog.setMaxWidth(20, Unit.REM);

        Button delete = new Button("Delete", e -> dialog.close());
        delete.addThemeVariants(ButtonVariant.LUMO_ERROR);
        dialog.getFooter().add(createEqualWidthActions(new Button("Cancel", e -> dialog.close()), delete));

        return dialog;
    }

    /**
     * Creates a dialog with a title and a message in its content area, below the given media, if any. It has the
     * alert dialog role and takes an answer from its actions only, not from a click outside of it.
     */
    private Dialog createAlertDialog(String titleText, String messageText, boolean centered, Component... media) {
        H2 title = new H2(titleText);
        title.addClassNames(FontSize.MEDIUM);

        Paragraph message = new Paragraph(messageText);
        message.addClassNames(FontSize.SMALL, Margin.Bottom.NONE, Margin.Top.XSMALL, TextColor.SECONDARY);

        Layout content = new Layout(media);
        content.add(title, message);
        content.setFlexDirection(Layout.FlexDirection.COLUMN);
        if (centered) {
            content.addClassNames(TextAlignment.CENTER);
            content.setAlignItems(Layout.AlignItems.CENTER);
        }

        Dialog dialog = new Dialog(content);
        dialog.getElement().setAttribute("aria-label", titleText);
        dialog.setAriaDescribedBy(message);
        dialog.setCloseOnOutsideClick(false);
        dialog.setRole("alertdialog");
        return dialog;
    }

    private Component createEqualWidthActions(Button... actions) {
        Layout layout = new Layout(actions);
        layout.setColumns(Layout.GridColumns.COLUMNS_2);
        layout.setDisplay(Layout.Display.GRID);
        layout.setGap(Layout.Gap.SMALL);
        layout.setWidthFull();
        return layout;
    }

    private Dialog createDrawer(String theme) {
        Dialog dialog = new Dialog();
        dialog.addThemeName(theme);
        dialog.setHeaderTitle("Notification settings");

        Button close = new Button(MaterialSymbol.CLOSE.create(), e -> dialog.close());
        close.addClassNames(TextColor.SECONDARY);
        close.addThemeVariants(ButtonVariant.LUMO_ICON, ButtonVariant.LUMO_TERTIARY);
        close.setAriaLabel("Close");
        dialog.getHeader().add(close);

        Paragraph description = new Paragraph("Choose how and when you want to hear about activity in your workspace.");
        description.addClassNames(Margin.NONE, TextColor.SECONDARY);
        dialog.add(description);

        Button save = new Button("Save", e -> dialog.close());
        save.addThemeVariants(ButtonVariant.LUMO_PRIMARY);
        dialog.getFooter().add(new Button("Cancel", e -> dialog.close()), save);

        return dialog;
    }
}
