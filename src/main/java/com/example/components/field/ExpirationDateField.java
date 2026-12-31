package com.example.components.field;

import com.example.components.Layout;
import com.vaadin.flow.component.combobox.ComboBox;
import com.vaadin.flow.component.customfield.CustomField;

/**
 * A field for a card's expiration date, with the month and the year as separate inputs.
 */
public class ExpirationDateField extends CustomField<ExpirationDateField.ExpirationDate> {

    private final ComboBox<String> month;
    private final ComboBox<String> year;

    public ExpirationDateField(String label) {
        setLabel(label);

        month = new ComboBox<>();
        month.setAriaLabel("Month");
        month.setItems("01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12");
        month.setPlaceholder("MM");

        year = new ComboBox<>();
        year.setAriaLabel("Year");
        year.setItems("25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35");
        year.setPlaceholder("YY");

        // Workaround for responsiveness
        month.getStyle().set("--vaadin-field-default-width", "auto");
        year.getStyle().set("--vaadin-field-default-width", "auto");

        Layout layout = new Layout(month, year);
        layout.setFlexGrow(month, year);
        layout.setGap(Layout.Gap.SMALL);
        add(layout);
    }

    @Override
    protected ExpirationDate generateModelValue() {
        if (month.isEmpty() || year.isEmpty()) {
            return null;
        }
        return new ExpirationDate(month.getValue(), year.getValue());
    }

    @Override
    protected void setPresentationValue(ExpirationDate expirationDate) {
        month.setValue(expirationDate == null ? null : expirationDate.month());
        year.setValue(expirationDate == null ? null : expirationDate.year());
    }

    /**
     * A two-digit month and year.
     */
    public record ExpirationDate(String month, String year) {
    }
}
