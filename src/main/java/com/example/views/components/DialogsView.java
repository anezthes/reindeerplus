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
import com.vaadin.flow.component.confirmdialog.ConfirmDialog;
import com.vaadin.flow.component.dialog.Dialog;
import com.vaadin.flow.component.html.Paragraph;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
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

        addH2("Alert", "A confirm dialog interrupts with a question that has to be answered before continuing.");
        add(createButtons(
                new Button("Alert dialog", e -> createAlertDialog().open()),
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

    private ConfirmDialog createAlertDialog() {
        ConfirmDialog dialog = new ConfirmDialog();
        dialog.setHeader("Discard unsaved changes?");
        dialog.setText("Anything you have written since the last save will be lost.");
        dialog.setCancelable(true);
        dialog.setCancelText("Keep editing");
        dialog.setConfirmText("Discard");
        return dialog;
    }

    private ConfirmDialog createDestructiveAlertDialog() {
        ConfirmDialog dialog = new ConfirmDialog();
        dialog.setHeader("Delete this workspace?");
        dialog.setText("Everything inside it will be deleted for everyone.");
        dialog.setCancelable(true);
        dialog.setConfirmText("Delete");
        dialog.setConfirmButtonTheme("error primary");
        return dialog;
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
