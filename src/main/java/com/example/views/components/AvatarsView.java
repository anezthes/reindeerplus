package com.example.views.components;

import com.example.components.Layout;
import com.example.util.Utility;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.badge.Badge;
import com.vaadin.flow.component.badge.BadgeVariant;
import com.vaadin.flow.component.shared.Tooltip;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.Border;
import com.vaadin.flow.theme.lumo.LumoUtility.BoxSizing;
import com.vaadin.flow.theme.lumo.LumoUtility.Position;

@PageTitle("Avatars")
@Route(value = "avatars", layout = MainLayout.class)
public class AvatarsView extends ComponentView {

    public AvatarsView() {
        addClassNames(AlignItems.START);

        addH2("Status badge");

        Layout avatars = new Layout(
                createAvatar("John Smith", "Online", BadgeVariant.SUCCESS),
                createAvatar("Emily Johnson", "Away", BadgeVariant.WARNING),
                createAvatar("Michael Davis", "Busy", BadgeVariant.ERROR),
                createAvatar("Sophia Brown", "Offline", BadgeVariant.CONTRAST)
        );
        avatars.setGap(Layout.Gap.MEDIUM);
        add(avatars);
    }

    private Component createAvatar(String name, String status, BadgeVariant variant) {
        Avatar avatar = new Avatar(name);

        // The border separates the badge from the avatar
        Badge badge = new Badge(status);
        badge.addClassNames(Border.ALL, Utility.Border.WIDTH_2, Utility.BorderColor.BASE, BoxSizing.CONTENT, Position.ABSOLUTE,
                Position.Bottom.NONE, Position.End.NONE);
        badge.addThemeVariants(BadgeVariant.DOT, BadgeVariant.FILLED, variant);
        Tooltip.forComponent(badge).setText(status);

        Layout layout = new Layout(avatar, badge);
        layout.setPosition(Layout.Position.RELATIVE);
        return layout;
    }
}
