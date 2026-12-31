package com.example.views.components;

import com.example.components.Layout;
import com.example.components.Span;
import com.example.views.MainLayout;
import com.vaadin.flow.component.Component;
import com.vaadin.flow.component.avatar.Avatar;
import com.vaadin.flow.component.avatar.AvatarVariant;
import com.vaadin.flow.component.combobox.ComboBox;
import com.vaadin.flow.data.renderer.ComponentRenderer;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.AlignItems;
import com.vaadin.flow.theme.lumo.LumoUtility.FontSize;
import com.vaadin.flow.theme.lumo.LumoUtility.FontWeight;
import com.vaadin.flow.theme.lumo.LumoUtility.TextColor;

import java.util.List;
import java.util.function.Function;

@PageTitle("Combo boxes")
@Route(value = "combo-boxes", layout = MainLayout.class)
public class ComboBoxesView extends ComponentView {

    private record User(String name, String username) {
    }

    private static final List<User> USERS = List.of(
            new User("Alice Johnson", "alice"),
            new User("Bob Smith", "bsmith"),
            new User("Carol Williams", "cwilliams")
    );

    public ComboBoxesView() {
        addClassNames(AlignItems.START);

        addH2("Two-line items");
        add(createComboBox("Author", this::renderUser));

        addH2("Avatar items");
        add(createComboBox("Assignee", this::renderUserWithAvatar));
    }

    private ComboBox<User> createComboBox(String label, Function<User, Component> renderer) {
        ComboBox<User> comboBox = new ComboBox<>(label);
        comboBox.setItemLabelGenerator(User::name);
        comboBox.setItems(USERS);
        comboBox.setOverlayWidth("15rem");
        comboBox.setRenderer(new ComponentRenderer<>(renderer::apply));
        return comboBox;
    }

    private Component renderUser(User user) {
        Layout layout = new Layout(
                new Span(user.name(), FontWeight.MEDIUM),
                new Span("@" + user.username(), FontSize.SMALL, TextColor.SECONDARY)
        );
        layout.setFlexDirection(Layout.FlexDirection.COLUMN);
        return layout;
    }

    private Component renderUserWithAvatar(User user) {
        Avatar avatar = new Avatar(user.name());
        avatar.addThemeVariants(AvatarVariant.LUMO_SMALL);
        avatar.getElement().setAttribute("aria-hidden", "true");

        Layout layout = new Layout(avatar, renderUser(user));
        layout.setAlignItems(Layout.AlignItems.CENTER);
        layout.setGap(Layout.Gap.SMALL);
        return layout;
    }
}
