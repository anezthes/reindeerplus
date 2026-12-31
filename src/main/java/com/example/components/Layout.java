package com.example.components;

import com.example.util.Utility;
import com.example.util.UtilityClass;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.html.Div;
import com.vaadin.flow.theme.lumo.LumoUtility;

/**
 * A flexible layout component supporting both flexbox and grid layouts.
 * <p>
 * The layout properties are set through {@link HasLayoutStyles}. The enums below wrap the corresponding utility
 * classes so that a property can only be given a value that makes sense for it.
 */
public class Layout extends Div implements HasLayoutStyles {

    /**
     * Creates a flex layout with the specified components.
     */
    public Layout(Component... components) {
        super(components);
        setDisplay(Display.FLEX);
    }

    /**
     * Replaces the content of this layout with the given components, skipping {@code null}s, and hides the
     * layout when it ends up empty. Meant for optional slots such as a prefix or a list of actions.
     */
    public void setContent(Component... components) {
        removeAll();
        if (components != null) {
            for (Component component : components) {
                if (component != null) {
                    add(component);
                }
            }
        }
        setVisible(getComponentCount() > 0);
    }

    /**
     * Alignment options for flex items along the cross axis.
     */
    public enum AlignItems implements UtilityClass {
        BASELINE(LumoUtility.AlignItems.BASELINE),
        CENTER(LumoUtility.AlignItems.CENTER),
        END(LumoUtility.AlignItems.END),
        START(LumoUtility.AlignItems.START),
        STRETCH(LumoUtility.AlignItems.STRETCH);

        private final String className;

        AlignItems(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Alignment options for individual flex items within their parent.
     */
    public enum AlignSelf implements UtilityClass {
        AUTO(LumoUtility.AlignSelf.AUTO),
        BASELINE(LumoUtility.AlignSelf.BASELINE),
        CENTER(LumoUtility.AlignSelf.CENTER),
        END(LumoUtility.AlignSelf.END),
        START(LumoUtility.AlignSelf.START),
        STRETCH(LumoUtility.AlignSelf.STRETCH);

        private final String className;

        AlignSelf(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Box sizing calculation methods.
     */
    public enum BoxSizing implements UtilityClass {
        BORDER(LumoUtility.BoxSizing.BORDER),
        CONTENT(LumoUtility.BoxSizing.CONTENT);

        private final String className;

        BoxSizing(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Horizontal gap sizes between grid or flex items.
     */
    public enum ColumnGap implements UtilityClass {
        PIXEL(Utility.Gap.Column.PX),
        XSMALL(LumoUtility.Gap.Column.XSMALL),
        SMALL(LumoUtility.Gap.Column.SMALL),
        MEDIUM(LumoUtility.Gap.Column.MEDIUM),
        LARGE(LumoUtility.Gap.Column.LARGE),
        XLARGE(LumoUtility.Gap.Column.XLARGE);

        private final String className;

        ColumnGap(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Grid column span options (number of columns an element spans).
     */
    public enum ColumnSpan implements UtilityClass {
        COLUMN_SPAN_1(LumoUtility.Grid.Column.COLUMN_SPAN_1),
        COLUMN_SPAN_2(LumoUtility.Grid.Column.COLUMN_SPAN_2),
        COLUMN_SPAN_3(LumoUtility.Grid.Column.COLUMN_SPAN_3),
        COLUMN_SPAN_4(LumoUtility.Grid.Column.COLUMN_SPAN_4),
        COLUMN_SPAN_5(LumoUtility.Grid.Column.COLUMN_SPAN_5),
        COLUMN_SPAN_6(LumoUtility.Grid.Column.COLUMN_SPAN_6),
        COLUMN_SPAN_7(LumoUtility.Grid.Column.COLUMN_SPAN_7),
        COLUMN_SPAN_8(LumoUtility.Grid.Column.COLUMN_SPAN_8),
        COLUMN_SPAN_9(LumoUtility.Grid.Column.COLUMN_SPAN_9),
        COLUMN_SPAN_10(LumoUtility.Grid.Column.COLUMN_SPAN_10),
        COLUMN_SPAN_11(LumoUtility.Grid.Column.COLUMN_SPAN_11),
        COLUMN_SPAN_12(LumoUtility.Grid.Column.COLUMN_SPAN_12),
        COLUMN_SPAN_FULL("col-span-full");

        private final String className;

        ColumnSpan(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Display layout modes.
     */
    public enum Display implements UtilityClass {
        FLEX(LumoUtility.Display.FLEX),
        GRID(LumoUtility.Display.GRID);

        private final String className;

        Display(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Flex container direction options.
     */
    public enum FlexDirection implements UtilityClass {
        COLUMN(LumoUtility.FlexDirection.COLUMN),
        COLUMN_REVERSE(LumoUtility.FlexDirection.COLUMN_REVERSE),
        ROW(LumoUtility.FlexDirection.ROW),
        ROW_REVERSE(LumoUtility.FlexDirection.ROW_REVERSE);

        private final String className;

        FlexDirection(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Flex wrapping behavior options.
     */
    public enum FlexWrap implements UtilityClass {
        NOWRAP(LumoUtility.FlexWrap.NOWRAP),
        WRAP(LumoUtility.FlexWrap.WRAP),
        WRAP_REVERSE(LumoUtility.FlexWrap.WRAP_REVERSE);

        private final String className;

        FlexWrap(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Gap sizes for both horizontal and vertical spacing.
     */
    public enum Gap implements UtilityClass {
        PIXEL(Utility.Gap.PX),
        XSMALL(LumoUtility.Gap.XSMALL),
        SMALL(LumoUtility.Gap.SMALL),
        MEDIUM(LumoUtility.Gap.MEDIUM),
        LARGE(LumoUtility.Gap.LARGE),
        XLARGE(LumoUtility.Gap.XLARGE);

        private final String className;

        Gap(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }

        public ColumnGap getColumnGap() {
            return ColumnGap.valueOf(this.name());
        }

        public RowGap getRowGap() {
            return RowGap.valueOf(this.name());
        }
    }

    /**
     * Grid column count options (number of columns in the grid).
     */
    public enum GridColumns implements UtilityClass {
        COLUMNS_1(LumoUtility.Grid.Column.COLUMNS_1),
        COLUMNS_2(LumoUtility.Grid.Column.COLUMNS_2),
        COLUMNS_3(LumoUtility.Grid.Column.COLUMNS_3),
        COLUMNS_4(LumoUtility.Grid.Column.COLUMNS_4),
        COLUMNS_5(LumoUtility.Grid.Column.COLUMNS_5),
        COLUMNS_6(LumoUtility.Grid.Column.COLUMNS_6),
        COLUMNS_7(LumoUtility.Grid.Column.COLUMNS_7),
        COLUMNS_8(LumoUtility.Grid.Column.COLUMNS_8),
        COLUMNS_9(LumoUtility.Grid.Column.COLUMNS_9),
        COLUMNS_10(LumoUtility.Grid.Column.COLUMNS_10),
        COLUMNS_11(LumoUtility.Grid.Column.COLUMNS_11),
        COLUMNS_12(LumoUtility.Grid.Column.COLUMNS_12);

        private final String className;

        GridColumns(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Line clamp options for limiting text to a specific number of lines.
     */
    public enum LineClamp implements UtilityClass {
        LINE_CLAMP_1("line-clamp-1"),
        LINE_CLAMP_2("line-clamp-2"),
        LINE_CLAMP_3("line-clamp-3"),
        LINE_CLAMP_4("line-clamp-4");

        private final String className;

        LineClamp(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Vertical gap sizes between grid or flex items.
     */
    public enum RowGap implements UtilityClass {
        PIXEL(Utility.Gap.Row.PX),
        XSMALL(LumoUtility.Gap.Row.XSMALL),
        SMALL(LumoUtility.Gap.Row.SMALL),
        MEDIUM(LumoUtility.Gap.Row.MEDIUM),
        LARGE(LumoUtility.Gap.Row.LARGE),
        XLARGE(LumoUtility.Gap.Row.XLARGE);

        private final String className;

        RowGap(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Alignment options for distributing items along the main axis.
     */
    public enum JustifyContent implements UtilityClass {
        AROUND(LumoUtility.JustifyContent.AROUND),
        BETWEEN(LumoUtility.JustifyContent.BETWEEN),
        CENTER(LumoUtility.JustifyContent.CENTER),
        END(LumoUtility.JustifyContent.END),
        EVENLY(LumoUtility.JustifyContent.EVENLY),
        START(LumoUtility.JustifyContent.START);

        private final String className;

        JustifyContent(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Overflow behavior options for content that exceeds element boundaries.
     */
    public enum Overflow implements UtilityClass {
        AUTO(LumoUtility.Overflow.AUTO),
        HIDDEN(LumoUtility.Overflow.HIDDEN);

        private final String className;

        Overflow(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

    /**
     * Positioning methods for elements.
     */
    public enum Position implements UtilityClass {
        ABSOLUTE(LumoUtility.Position.ABSOLUTE),
        FIXED(LumoUtility.Position.FIXED),
        RELATIVE(LumoUtility.Position.RELATIVE),
        STATIC(LumoUtility.Position.STATIC),
        STICKY(LumoUtility.Position.STICKY);

        private final String className;

        Position(String className) {
            this.className = className;
        }

        @Override
        public String getClassName() {
            return this.className;
        }
    }

}
