"use client";

import { Building, Calendar, LogOut } from "iconoir-react";
import { Avatar, Button, Icon, Menu, Stack, Text } from "@skeptic-ds/ui";
import { colorFor, initialsOf } from "@/lib/identity";
import styles from "@/components/account-menu.module.css";

export type Account = {
  email: string;
  /** Empty when the account was never connected to Google. */
  name: string;
  imageUrl: string | null;
};

/** The logged-in person, with their company details, their calendar and logging out. */
export function AccountMenu({
  account,
  onOpenCompany,
  onOpenCalendar,
  onLogOut,
}: {
  account: Account;
  onOpenCompany: () => void;
  onOpenCalendar: () => void;
  onLogOut: () => void;
}) {
  const { email, name, imageUrl } = account;
  const initials = initialsOf(name) || email.charAt(0).toUpperCase();

  return (
    <Menu.Root>
      <Menu.Trigger
        render={
          <Button icon label="Account" variant="ghost">
            <Avatar.Root color={imageUrl ? undefined : colorFor(email)}>
              {imageUrl ? <Avatar.Image src={imageUrl} alt="" referrerPolicy="no-referrer" /> : null}
              <Avatar.Fallback>{initials}</Avatar.Fallback>
            </Avatar.Root>
          </Button>
        }
      />
      <Menu.Portal>
        <Menu.Positioner sideOffset={4} align="end">
          <Menu.Popup>
            <Stack gap="0" className={styles.person}>
              {name ? <Text weight="medium">{name}</Text> : null}
              <Text variant="muted">{email}</Text>
            </Stack>
            <Menu.Separator />
            <Menu.Item onClick={onOpenCompany}>
              <Icon size="sm">
                <Building />
              </Icon>
              Company
            </Menu.Item>
            <Menu.Item onClick={onOpenCalendar}>
              <Icon size="sm">
                <Calendar />
              </Icon>
              Calendar
            </Menu.Item>
            <Menu.Item onClick={onLogOut}>
              <Icon size="sm">
                <LogOut />
              </Icon>
              Log out
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
