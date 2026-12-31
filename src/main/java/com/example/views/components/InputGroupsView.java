package com.example.views.components;

import com.example.components.InputGroup;
import com.example.components.Layout;
import com.example.components.MaterialSymbol;
import com.example.components.field.CreditCardField;
import com.example.components.field.PriceField;
import com.example.theme.ButtonTheme;
import com.example.theme.InputTheme;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.component.datepicker.DatePicker;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;


@PageTitle("Input groups")
@Route(value = "input-groups", layout = MainLayout.class)
public class InputGroupsView extends ComponentView {

    public InputGroupsView() {
        addClassNames(AlignItems.START);

        addH2("Theme: inset label");
        add(createTextField(InputTheme.INSET_LABEL));
        add(createTextFieldWithoutLabel(InputTheme.INSET_LABEL));

        addH2("Theme: outline");
        add(createTextFields(InputTheme.OUTLINE));

        addH2("Theme: inset label & outline");
        add(createTextField(InputTheme.INSET_LABEL, InputTheme.OUTLINE));

        addH2("Example: input with button");
        add(createInputWithButton(false));
        add(createInputWithButton(true));

        addH2("Example: button group");
        add(createButtonGroupExample());

        addH2("Example: price");
        add(createPriceExample(false));
        add(createPriceExample(true));

        addH2("Example: vertical group");
        add(createVerticalGroupExample());

        addH2("Example: credit card");
        add(createCreditCardExample());
    }

    private TextField createTextField(String... themeNames) {
        TextField textField = new TextField("Label");
        textField.addThemeNames(themeNames);
        return textField;
    }

    private TextField createTextField(MaterialSymbol symbol, String... themeNames) {
        TextField textField = createTextField(themeNames);
        textField.setPrefixComponent(symbol.create());
        return textField;
    }

    private TextField createTextFieldWithoutLabel(String... themeNames) {
        /* Demo purposes only; always use labels! */
        TextField textField = new TextField();
        textField.addThemeNames(themeNames);
        return textField;
    }

    private Component[] createTextFields(String... themeNames) {
        TextField enabled = createTextField(themeNames);

        TextField disabled = createTextField(themeNames);
        disabled.setEnabled(false);

        TextField readonly = createTextField(themeNames);
        readonly.setReadOnly(true);

        TextField invalid = createTextField(themeNames);
        invalid.setInvalid(true);

        return new Component[]{enabled, disabled, readonly, invalid};
    }

    private Component createInputWithButton(boolean outline) {
        TextField textField = new TextField("Search");
        textField.setThemeName(InputTheme.OUTLINE, outline);

        Button button = new Button("Advanced", MaterialSymbol.SEARCH.create());
        button.setThemeName(ButtonTheme.OUTLINE, outline);

        return new InputGroup(textField, button);
    }

    private Component createButtonGroupExample() {
        Button back = createIconButton(MaterialSymbol.ARROW_BACK, "Go back");
        Button archive = createButton("Archive");
        Button report = createButton("Report");
        Button snooze = createButton("Snooze");
        Button more = createIconButton(MaterialSymbol.MORE_HORIZ, "More options");

        Layout layout = new Layout(back, new InputGroup(archive, report), new InputGroup(snooze, more));
        layout.setGap(Layout.Gap.SMALL);
        return layout;
    }

    private Button createButton(String text) {
        Button button = new Button(text);
        button.addThemeNames(ButtonTheme.OUTLINE);
        return button;
    }

    private Button createIconButton(MaterialSymbol symbol, String label) {
        Button button = new Button(symbol.create());
        button.addThemeNames(ButtonTheme.OUTLINE);
        button.addThemeVariants(ButtonVariant.LUMO_ICON);
        button.setAriaLabel(label);
        button.setTooltipText(label);
        return button;
    }

    private Component createPriceExample(boolean outline) {
        PriceField priceField = new PriceField("Price");
        if (outline) {
            priceField.addThemeNames(InputTheme.OUTLINE);
        }
        return priceField;
    }

    private Component createVerticalGroupExample() {
        DatePicker startDate = new DatePicker();
        startDate.setAriaLabel("Start date");
        startDate.addThemeNames(InputTheme.OUTLINE);

        DatePicker endDate = new DatePicker();
        endDate.setAriaLabel("End date");
        endDate.addThemeNames(InputTheme.OUTLINE);

        InputGroup inputGroup = new InputGroup(startDate, endDate);
        inputGroup.setFlexDirection(Layout.FlexDirection.COLUMN);
        return inputGroup;
    }

    private Component createCreditCardExample() {
        return new CreditCardField("Credit Card");
    }
}
