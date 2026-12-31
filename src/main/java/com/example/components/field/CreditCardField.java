package com.example.components.field;

import com.example.components.InputGroup;
import com.example.components.Layout;
import com.vaadin.flow.component.customfield.CustomField;
import com.vaadin.flow.component.textfield.TextField;

/**
 * A field for a credit card's number, expiration date and security code.
 */
public class CreditCardField extends CustomField<CreditCardField.CreditCard> {

    private final TextField number;
    private final TextField expiration;
    private final TextField csc;

    public CreditCardField(String label) {
        this();
        setLabel(label);
    }

    public CreditCardField() {
        number = new TextField();
        number.setAriaLabel("Card number");
        number.setPlaceholder("Card number");

        expiration = new TextField();
        expiration.setAriaLabel("Expiration date");
        expiration.setPlaceholder("Expiration date");

        csc = new TextField();
        csc.setAriaLabel("Security code");
        csc.setPlaceholder("Security code");

        InputGroup row = new InputGroup(expiration, csc);
        InputGroup col = new InputGroup(number, row);
        col.setFlexDirection(Layout.FlexDirection.COLUMN);
        add(col);
    }

    @Override
    protected CreditCard generateModelValue() {
        return new CreditCard(number.getValue(), expiration.getValue(), csc.getValue());
    }

    @Override
    protected void setPresentationValue(CreditCard creditCard) {
        number.setValue(creditCard == null ? "" : creditCard.number());
        expiration.setValue(creditCard == null ? "" : creditCard.expiration());
        csc.setValue(creditCard == null ? "" : creditCard.csc());
    }

    public record CreditCard(String number, String expiration, String csc) {
    }
}
