package com.example.views.components;

import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.Span;
import com.example.util.Utility;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.HasEnabled;
import com.vaadin.flow.component.Key;
import com.vaadin.flow.component.UI;
import com.vaadin.flow.component.Unit;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.Background;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;
import com.vaadin.flow.theme.lumo.LumoUtility.Margin;
import com.vaadin.flow.theme.lumo.LumoUtility.Padding;

@PageTitle("Spinners")
@Route(value = "spinners", layout = MainLayout.class)
public class SpinnersView extends ComponentView {

    public SpinnersView() {
        addClassNames(AlignItems.START);

        addH2("Status");
        add(createStatus());

        addH2("Buttons", "Click a button to see its loading state.");
        add(createButtons());

        addH2("Badges");
        add(createBadges());

        addH2("Text field", "Press Enter to see the loading state.");
        add(createTextField());
    }

    private Component createStatus() {
        Span label = new Span("Processing payment…", FontWeight.MEDIUM, Margin.End.AUTO);

        Layout status = new Layout(createSpinner(), label, new Span("$100.00"));
        status.addClassNames(Background.CONTRAST_5, BorderRadius.LARGE, Padding.Horizontal.MEDIUM, Padding.Vertical.SMALL);
        status.getElement().setAttribute("role", "status");
        status.setAlignItems(Layout.AlignItems.CENTER);
        status.setBoxSizing(Layout.BoxSizing.BORDER);
        status.setGap(Layout.Gap.SMALL);
        status.setMaxWidth(100, Unit.PERCENTAGE);
        status.setWidth(480, Unit.PIXELS);
        return status;
    }

    private Component createButtons() {
        Layout buttons = new Layout(
                createButton("Save", "Saving…", MaterialSymbol.SAVE, ButtonVariant.LUMO_PRIMARY),
                createButton("Generate", "Generating…", MaterialSymbol.PLAY_ARROW),
                createButton("Refresh", "Refreshing…", MaterialSymbol.REFRESH, ButtonVariant.LUMO_TERTIARY)
        );
        buttons.setFlexWrap(Layout.FlexWrap.WRAP);
        buttons.setGap(Layout.Gap.SMALL);
        return buttons;
    }

    private Button createButton(String text, String loadingText, MaterialSymbol symbol, ButtonVariant... variants) {
        Button button = new Button(text, symbol.create());
        button.addThemeVariants(variants);
        button.addClickListener(e -> {
            button.setIcon(createSpinner());
            button.setText(loadingText);
            runTask(button, () -> {
                button.setIcon(symbol.create());
                button.setText(text);
            });
        });
        return button;
    }

    private Component createBadges() {
        Badge filled = new Badge("Syncing", createSpinner());
        filled.addThemeVariants(BadgeVariant.FILLED);

        Layout badges = new Layout(filled, new Badge("Syncing", createSpinner()));
        badges.setGap(Layout.Gap.SMALL);
        return badges;
    }

    private TextField createTextField() {
        TextField textField = new TextField("Message");
        textField.addKeyDownListener(Key.ENTER, e -> {
            textField.setSuffixComponent(createSpinner());
            runTask(textField, () -> {
                textField.setSuffixComponent(null);
                textField.clear();
            });
        });
        return textField;
    }

    private Component createSpinner() {
        return MaterialSymbol.PROGRESS_ACTIVITY.create(Utility.ANIMATE_SPIN);
    }

    /**
     * Disables the component for two seconds, which stands in for a long-running task, and then runs the given
     * callback.
     */
    private <C extends Component & HasEnabled> void runTask(C component, Runnable whenDone) {
        component.setEnabled(false);
        // Run from the page, as the server ignores what a disabled component sends
        UI.getCurrent().getPage()
                .executeJs("return new Promise(resolve => setTimeout(resolve, 2000))")
                .then(result -> {
                    component.setEnabled(true);
                    whenDone.run();
                });
    }
}
