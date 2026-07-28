"use client";

import {
  Button,
  CloseButton,
  Description,
  Drawer,
  Label,
  ListBox,
} from "@heroui/react";
import {
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { useReducer } from "react";
import { UserForm } from "@/components/forms/user-form";
import { DeleteConfirm } from "@/components/user/delete-confirm";
import { ResetPasswordConfirm } from "@/components/user/reset-password";
import { type Usuario } from "./types";

type DrawerState =
  | { mode: "closed" }
  | { mode: "add" }
  | { mode: "options"; user: Usuario }
  | { mode: "edit"; user: Usuario }
  | { mode: "delete"; user: Usuario }
  | { mode: "reset"; user: Usuario };

type DrawerAction =
  | { type: "OPEN_ADD" }
  | { type: "OPEN_OPTIONS"; user: Usuario }
  | { type: "OPEN_EDIT"; user: Usuario }
  | { type: "OPEN_DELETE"; user: Usuario }
  | { type: "OPEN_RESET"; user: Usuario }
  | { type: "BACK_TO_OPTIONS" }
  | { type: "CLOSE" };

function drawerReducer(state: DrawerState, action: DrawerAction): DrawerState {
  switch (action.type) {
    case "OPEN_ADD":
      return { mode: "add" };
    case "OPEN_OPTIONS":
      return { mode: "options", user: action.user };
    case "OPEN_EDIT":
      return { mode: "edit", user: action.user };
    case "OPEN_DELETE":
      return { mode: "delete", user: action.user };
    case "OPEN_RESET":
      return { mode: "reset", user: action.user };
    case "BACK_TO_OPTIONS":
      return "user" in state
        ? { mode: "options", user: state.user }
        : { mode: "closed" };
    case "CLOSE":
      return { mode: "closed" };
  }
}

export default function UserClient({ usuarios }: { usuarios: Usuario[] }) {
  const [drawer, dispatch] = useReducer(drawerReducer, { mode: "closed" });

  const open = drawer.mode !== "closed";
  const page =
    drawer.mode === "closed" || drawer.mode === "add"
      ? 2
      : drawer.mode === "options"
        ? 1
        : 2;

  function handleClose(isOpen: boolean) {
    if (!isOpen) dispatch({ type: "CLOSE" });
  }

  return (
    <>
      <Button
        isIconOnly
        className="ml-auto"
        onClick={() => dispatch({ type: "OPEN_ADD" })}
        aria-label="Agregar usuario"
      >
        <Plus />
      </Button>

      <Drawer isOpen={open} onOpenChange={handleClose}>
        <Drawer.Backdrop>
          <Drawer.Content placement="bottom">
            <Drawer.Dialog>
              <Drawer.Handle />
              <Drawer.CloseTrigger />
              {(drawer.mode === "edit" ||
                drawer.mode === "delete" ||
                drawer.mode === "reset") && (
                <CloseButton
                  className="absolute top-4 left-4"
                  onClick={() => dispatch({ type: "BACK_TO_OPTIONS" })}
                >
                  <ChevronLeft />
                </CloseButton>
              )}
              <Drawer.Body className="pt-4">
                <div className="t-page-slide" data-page={page}>
                  <section className="t-page" data-page-id="1">
                    {drawer.mode === "options" && (
                      <ListBox aria-label="Opciones" selectionMode="none">
                        <ListBox.Item
                          textValue="Reiniciar contraseña"
                          onAction={() =>
                            dispatch({ type: "OPEN_RESET", user: drawer.user })
                          }
                        >
                          <RotateCcw />
                          Reiniciar contraseña
                        </ListBox.Item>
                        <ListBox.Item
                          textValue="Editar"
                          onAction={() =>
                            dispatch({ type: "OPEN_EDIT", user: drawer.user })
                          }
                        >
                          <Pencil />
                          Editar
                        </ListBox.Item>
                        <ListBox.Item
                          textValue="Eliminar"
                          onAction={() =>
                            dispatch({ type: "OPEN_DELETE", user: drawer.user })
                          }
                        >
                          <Trash2 />
                          Eliminar
                        </ListBox.Item>
                      </ListBox>
                    )}
                  </section>

                  <section className="t-page" data-page-id="2">
                    {drawer.mode === "add" && (
                      <div>
                        <UserForm setOpen={() => dispatch({ type: "CLOSE" })} />
                      </div>
                    )}
                    {drawer.mode === "edit" && (
                      <div>
                        <UserForm
                          setOpen={() => dispatch({ type: "CLOSE" })}
                          usuario={drawer.user}
                        />
                      </div>
                    )}
                    {drawer.mode === "delete" && (
                      <DeleteConfirm
                        activeUser={drawer.user}
                        onBack={() => dispatch({ type: "BACK_TO_OPTIONS" })}
                        onClose={() => dispatch({ type: "CLOSE" })}
                      />
                    )}
                    {drawer.mode === "reset" && (
                      <ResetPasswordConfirm
                        activeUser={drawer.user}
                        onBack={() => dispatch({ type: "BACK_TO_OPTIONS" })}
                        onClose={() => dispatch({ type: "CLOSE" })}
                      />
                    )}
                  </section>
                </div>
              </Drawer.Body>
            </Drawer.Dialog>
          </Drawer.Content>
        </Drawer.Backdrop>
      </Drawer>

      <ListBox
        aria-label="Users"
        className="bg-white rounded-3xl p-2 col-span-2"
        selectionMode="none"
      >
        {usuarios.map((u) => (
          <ListBox.Item
            key={u.id}
            textValue={u.name}
            onAction={() => dispatch({ type: "OPEN_OPTIONS", user: u })}
            className="flex justify-between items-center"
          >
            <div className="flex flex-col">
              <Label>{u.name}</Label>
              <Description>@{u.username}</Description>
            </div>
            <ChevronRight />
          </ListBox.Item>
        ))}
      </ListBox>
    </>
  );
}
