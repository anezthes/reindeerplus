package com.example.components.field;

import com.example.components.InputGroup;
import com.example.theme.InputTheme;
import com.vaadin.flow.component.customfield.CustomField;
import com.vaadin.flow.component.textfield.TextField;

/**
 * A field for a minimum and maximum price.
 */
public class PriceRangeField extends CustomField<PriceRangeField.PriceRange> {

    private final TextField minimum;
    private final TextField maximum;

    public PriceRangeField(String label) {
        setLabel(label);

        minimum = new TextField();
        minimum.addThemeName(InputTheme.OUTLINE);
        minimum.setAriaLabel("Minimum price");
        minimum.setPlaceholder("Min");
        minimum.setTooltipText("Minimum price");

        maximum = new TextField();
        maximum.addThemeName(InputTheme.OUTLINE);
        maximum.setAriaLabel("Maximum price");
        maximum.setPlaceholder("Max");
        maximum.setTooltipText("Maximum price");

        add(new InputGroup(minimum, maximum));
    }

    @Override
    protected PriceRange generateModelValue() {
        return new PriceRange(minimum.getValue(), maximum.getValue());
    }

    @Override
    protected void setPresentationValue(PriceRange priceRange) {
        minimum.setValue(priceRange == null ? "" : priceRange.minimum());
        maximum.setValue(priceRange == null ? "" : priceRange.maximum());
    }

    public record PriceRange(String minimum, String maximum) {
    }
}
