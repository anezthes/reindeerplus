package com.example.util;

import com.vaadin.flow.theme.lumo.LumoUtility;

public class Font {

    public enum Size implements UtilityClass {
        XXSMALL(LumoUtility.FontSize.XXSMALL),
        XSMALL(LumoUtility.FontSize.XSMALL),
        SMALL(LumoUtility.FontSize.SMALL),
        MEDIUM(LumoUtility.FontSize.MEDIUM),
        LARGE(LumoUtility.FontSize.LARGE),
        XLARGE(LumoUtility.FontSize.XLARGE),
        XXLARGE(LumoUtility.FontSize.XXLARGE),
        XXXLARGE(LumoUtility.FontSize.XXXLARGE);

        private final String className;

        Size(String className) {
            this.className = className;
        }

        @Override
    public String getClassName() {
            return this.className;
        }
    }

    public enum Weight implements UtilityClass {
        THIN(LumoUtility.FontWeight.THIN),
        EXTRALIGHT(LumoUtility.FontWeight.EXTRALIGHT),
        LIGHT(LumoUtility.FontWeight.LIGHT),
        NORMAL(LumoUtility.FontWeight.NORMAL),
        MEDIUM(LumoUtility.FontWeight.MEDIUM),
        SEMIBOLD(LumoUtility.FontWeight.SEMIBOLD),
        BOLD(LumoUtility.FontWeight.BOLD),
        EXTRABOLD(LumoUtility.FontWeight.EXTRABOLD),
        BLACK(LumoUtility.FontWeight.BLACK);

        private final String className;

        Weight(String className) {
            this.className = className;
        }

        @Override
    public String getClassName() {
            return this.className;
        }
    }

}
