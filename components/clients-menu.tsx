"use client";

import { Group, Plus } from "iconoir-react";
import { Button, Icon, Menu, Text } from "@skeptic-ds/ui";
import { hasEndedBy, type Client } from "@/lib/billing";
import { ClientThumbnail } from "@/components/client-thumbnail";
import styles from "@/components/clients-menu.module.css";

/** Every client, past ones included, to open and edit. */
export function ClientsMenu({
  clients,
  today,
  onEdit,
  onAdd,
}: {
  clients: Client[];
  today: string;
  onEdit: (client: Client) => void;
  onAdd: () => void;
}) {
  const hasEnded = (client: Client) => !client.is_active || hasEndedBy(client, today);
  const current = clients.filter((client) => !hasEnded(client));
  const past = clients.filter(hasEnded);

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button variant="secondary">
            <Icon size="sm">
              <Group />
            </Icon>
            Clients
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={4} align="end">
          <Menu.Popup className={styles.popup}>
            {[...current, ...past].map((client) => (
              <Menu.Item key={client.id} onClick={() => onEdit(client)}>
                <ClientThumbnail
                  id={client.id}
                  name={client.name}
                  logoUrl={client.logo_url}
                  size="sm"
                />
                <span className={styles.name}>{client.name}</span>
                {hasEnded(client) ? <Text variant="muted">Ended</Text> : null}
              </Menu.Item>
            ))}
            {clients.length > 0 ? <Menu.Separator /> : null}
            <Menu.Item onClick={onAdd}>
              <Icon size="sm">
                <Plus />
              </Icon>
              Add client
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
