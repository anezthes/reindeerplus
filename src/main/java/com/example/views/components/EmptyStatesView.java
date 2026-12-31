package com.example.views.components;

import com.example.components.EmptyState;
import com.example.components.MaterialSymbol;
import com.example.views.MainLayout;
import com.vaadin.flow.component.avatar.AvatarGroup;
import com.vaadin.flow.component.avatar.AvatarGroup.AvatarGroupItem;
import com.vaadin.flow.component.button.Button;
import com.vaadin.flow.component.button.ButtonVariant;
import com.vaadin.flow.router.PageTitle;
import com.vaadin.flow.router.Route;
import com.vaadin.flow.theme.lumo.LumoUtility.Border;
import com.vaadin.flow.theme.lumo.LumoUtility.BorderRadius;
import com.vaadin.flow.theme.lumo.LumoUtility.Width;

@PageTitle("Empty states")
@Route(value = "empty-states", layout = MainLayout.class)
public class EmptyStatesView extends ComponentView {

    public EmptyStatesView() {
        addH2("Basic");
        add(createBasicEmptyState());

        addH2("Avatar group");
        add(createAvatarGroupEmptyState());
    }

    private EmptyState createBasicEmptyState() {
        Button createDocument = new Button("Create document");
        createDocument.addThemeVariants(ButtonVariant.LUMO_PRIMARY);

        Button importFile = new Button("Import file");

        EmptyState emptyState = new EmptyState("This space is empty",
                "Nothing has been written here yet.\nStart a document, or bring one over from somewhere else.",
                createDocument, importFile);
        emptyState.addClassNames(Border.ALL, BorderRadius.LARGE);
        emptyState.setIcon(MaterialSymbol.FOLDER_OPEN);
        return emptyState;
    }

    private EmptyState createAvatarGroupEmptyState() {
        AvatarGroup avatarGroup = new AvatarGroup(new AvatarGroupItem(), new AvatarGroupItem(), new AvatarGroupItem());
        avatarGroup.addClassNames(Width.AUTO);

        Button inviteTeammates = new Button("Invite teammates", MaterialSymbol.ADD.create());
        inviteTeammates.addThemeVariants(ButtonVariant.LUMO_PRIMARY);

        EmptyState emptyState = new EmptyState("Nobody else here yet",
                "Invite teammates to write and review alongside you", inviteTeammates);
        emptyState.addClassNames(Border.ALL, BorderRadius.LARGE);
        emptyState.setMedia(avatarGroup);
        return emptyState;
    }

}
