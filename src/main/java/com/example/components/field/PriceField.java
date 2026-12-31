package com.example.components.field;

import com.example.components.InputGroup;
import com.example.components.MaterialSymbol;
import com.vaadin.flow.component.customfield.CustomField;
import com.vaadin.flow.component.select.Select;
import com.vaadin.flow.component.textfield.TextField;
import com.vaadin.flow.theme.lumo.LumoUtility.IconSize;

/**
 * A field for an amount and its currency.
 */
public class PriceField extends CustomField<PriceField.Price> {

    public static final String EUR = "EUR";
    public static final String GBP = "GBP";
    public static final String USD = "USD";

    private final TextField amount;
    private final Select<String> currency;

    public PriceField(String label) {
        this();
        setLabel(label);
    }

    public PriceField() {
        amount = new TextField();
        amount.setAriaLabel("Amount");

        currency = new Select<>();
        currency.addValueChangeListener(e -> updateAmountPrefix());
        currency.setAriaLabel("Currency");
        currency.setItems(EUR, GBP, USD);
        currency.setValue(EUR);
        currency.setWidth("6em");

        InputGroup inputGroup = new InputGroup(amount, currency);
        add(inputGroup);
    }

    @Override
    public void addThemeName(String themeName) {
        super.addThemeName(themeName);
        amount.addThemeName(themeName);
        currency.addThemeName(themeName);
    }

    @Override
    public void addThemeNames(String... themeNames) {
        super.addThemeNames(themeNames);
        amount.addThemeNames(themeNames);
        currency.addThemeNames(themeNames);
    }

    private void updateAmountPrefix() {
        MaterialSymbol symbol = switch (currency.getValue()) {
            case EUR -> MaterialSymbol.EURO;
            case GBP -> MaterialSymbol.CURRENCY_POUND;
            default -> MaterialSymbol.ATTACH_MONEY;
        };
        amount.setPrefixComponent(symbol.create(IconSize.SMALL));
    }

    @Override
    protected Price generateModelValue() {
        return new Price(amount.getValue(), currency.getValue());
    }

    @Override
    protected void setPresentationValue(Price price) {
        amount.setValue(price == null ? "" : price.amount());
        currency.setValue(price == null ? EUR : price.currency());
    }

    public record Price(String amount, String currency) {
    }
}
