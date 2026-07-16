from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsOwner(BasePermission):
    """Object-level: allow access only to the object's owner."""

    def has_object_permission(self, request, view, obj):
        owner = getattr(obj, 'owner', None) or getattr(obj, 'user', None) or getattr(obj, 'created_by', None)
        return owner == request.user


class IsOwnerOrReadOnly(BasePermission):
    """Allow read to anyone authenticated; write only to owner."""

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        owner = getattr(obj, 'owner', None) or getattr(obj, 'user', None) or getattr(obj, 'created_by', None)
        return owner == request.user


class IsWorkspaceMember(BasePermission):
    """Allow access only to members of the workspace."""

    message = 'You are not a member of this workspace.'

    def has_object_permission(self, request, view, obj):
        workspace = getattr(obj, 'workspace', obj)
        return workspace.members.filter(user=request.user).exists()


class IsWorkspaceAdmin(BasePermission):
    """Allow write actions only to workspace admins/owners."""

    message = 'You must be a workspace admin to perform this action.'

    def has_object_permission(self, request, view, obj):
        if request.method in SAFE_METHODS:
            return True
        workspace = getattr(obj, 'workspace', obj)
        return workspace.members.filter(
            user=request.user,
            role__in=['owner', 'admin'],
        ).exists()
