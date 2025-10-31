private static Npc Skien_halloween(int mapId, int status, int cx, int cy, int tempId, int avartar) {
    return new Npc(mapId, status, cx, cy, tempId, avartar) {
        @Override
        public void openBaseMenu(Player player) {
            if (canOpenNpc(player)) {
                this.createOtherMenu(player, ConstNpc.BASE_MENU, "|7| SỰ KIỆN Halloween"
                        + "\n\n|2|Nguyên liệu cần để chơi Halloween"
                        + "\n|-1|- Rương Bạc Halloween : 49 Kẹo mắt ma + 49 Kẹo bí ngô + 49 Kẹo bông băng + 49 Giỏ kẹo"
                        + "\n|-1|- Rương Vàng Halloween : 64 Kẹo mắt ma + 64 Kẹo bí ngô + 64 Que kem + 64 Socola + 64 Giỏ kẹo"
                        + "\n|7|Chế tạo Rương Halloween sẽ tốn phí 100Tr Vàng/lần "
                        + "\n\n|1| Mày Vẫn Chưa Hiểu ??",
                        "Giải Thích Thêm", "Chế Tạo", "Shop Halloween");
            }
        }

        @Override
        public void confirmMenu(Player player, int select) {
            if (canOpenNpc(player)) {
                if (player.iDMark.isBaseMenu()) {
                    switch (select) {
                        case 0: {
                            this.createOtherMenu(player, 1234,
                                    "|7|SỰ KIỆN Halloween NRO VH"
                                            + "\n\n|2|Cách thức tìm nguyên liệu để chơi Halloween"
                                            + "\n|4|- Kẹo mắt ma : Đánh quái Sên ở Tương lai"
                                            + "\n- Kẹo bí ngô : Sử dụng cải trang Bill Bí Ngô"
                                            + "\n- Kẹo bông băng : Đánh các quái bay"
                                            + "\n- Giỏ kẹo : Đánh quái 6000 hp"
                                            + "\n- Socola : Đánh quái 1500 hp"
                                            + "\n- Que kem : Đánh quái bất kỳ có thể rớt"
                                            + "\n\n|7|Mày hiểu hôn ???",
                                    "Đã hiểu");
                            break;
                        }
                        case 1: {
                            this.createOtherMenu(player, 1111,
                                    "|7|SỰ KIỆN Halloween VĂN HÓA"
                                            + "\n\n|2|Mày muốn chế Rương gì?",
                                    "Rương\nBạc", "Rương\nVàng");
                            break;
                        }
                        case 3: {
                            ShopServiceNew.gI().opendShop(player, "SHOP_halloween", true);
                            break;
                        }
                    }
                } else if (player.iDMark.getIndexMenu() == 1111) {
                    switch (select) {
                        case 0: { // RƯƠNG BẠC HALLOWEEN
                            Item keomatma = InventoryServiceNew.gI().findItemBag(player, 1357); // Kẹo mắt ma
                            Item keobingo = InventoryServiceNew.gI().findItemBag(player, 1358); // Kẹo bí ngô
                            Item keobongbang = InventoryServiceNew.gI().findItemBag(player, 1359); // Kẹo bông băng
                            Item giokeo = InventoryServiceNew.gI().findItemBag(player, 1362); // Giỏ kẹo

                            if (keomatma == null || keomatma.quantity < 49)
                                this.npcChat(player, "|7|Bạn không đủ 49 Kẹo mắt ma");
                            else if (keobingo == null || keobingo.quantity < 49)
                                this.npcChat(player, "|7|Bạn không đủ 49 Kẹo bí ngô");
                            else if (keobongbang == null || keobongbang.quantity < 49)
                                this.npcChat(player, "|7|Bạn không đủ 49 Kẹo bông băng");
                            else if (giokeo == null || giokeo.quantity < 49)
                                this.npcChat(player, "|7|Bạn không đủ 49 Giỏ kẹo");
                            else if (player.inventory.gold < 100_000_000)
                                this.npcChat(player, "|7|Bạn không đủ 100Tr Vàng");
                            else if (InventoryServiceNew.gI().getCountEmptyBag(player) == 0)
                                this.npcChat(player, "|7|Hành trang của bạn không đủ chỗ trống");
                            else {
                                player.inventory.gold -= 100_000_000;
                                InventoryServiceNew.gI().subQuantityItemsBag(player, keomatma, 49);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, keobingo, 49);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, keobongbang, 49);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, giokeo, 49);
                                Service.getInstance().sendMoney(player);
                                Item ruongbac = ItemService.gI().createNewItem((short) 571); // ID Rương Bạc
                                ruongbac.itemOptions.add(new Item.ItemOption(30, 1)); // ví dụ option
                                InventoryServiceNew.gI().addItemBag(player, ruongbac);
                                InventoryServiceNew.gI().sendItemBags(player);
                                this.npcChat(player, "|4|Bạn đã chế tạo thành công RƯƠNG BẠC HALLOWEEN!");
                            }
                            break;
                        }
                        case 1: { // RƯƠNG VÀNG HALLOWEEN
                            Item keomatma = InventoryServiceNew.gI().findItemBag(player, 1357);
                            Item keobingo = InventoryServiceNew.gI().findItemBag(player, 1358);
                            Item quekem = InventoryServiceNew.gI().findItemBag(player, 1360);
                            Item socola = InventoryServiceNew.gI().findItemBag(player, 1361);
                            Item giokeo = InventoryServiceNew.gI().findItemBag(player, 1362);

                            if (keomatma == null || keomatma.quantity < 64)
                                this.npcChat(player, "|7|Bạn không đủ 64 Kẹo mắt ma");
                            else if (keobingo == null || keobingo.quantity < 64)
                                this.npcChat(player, "|7|Bạn không đủ 64 Kẹo bí ngô");
                            else if (quekem == null || quekem.quantity < 64)
                                this.npcChat(player, "|7|Bạn không đủ 64 Que kem");
                            else if (socola == null || socola.quantity < 64)
                                this.npcChat(player, "|7|Bạn không đủ 64 Socola");
                            else if (giokeo == null || giokeo.quantity < 64)
                                this.npcChat(player, "|7|Bạn không đủ 64 Giỏ kẹo");
                            else if (player.inventory.gold < 100_000_000)
                                this.npcChat(player, "|7|Bạn không đủ 100Tr Vàng");
                            else if (InventoryServiceNew.gI().getCountEmptyBag(player) == 0)
                                this.npcChat(player, "|7|Hành trang của bạn không đủ chỗ trống");
                            else {
                                player.inventory.gold -= 100_000_000;
                                InventoryServiceNew.gI().subQuantityItemsBag(player, keomatma, 64);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, keobingo, 64);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, quekem, 64);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, socola, 64);
                                InventoryServiceNew.gI().subQuantityItemsBag(player, giokeo, 64);
                                Service.getInstance().sendMoney(player);
                                Item ruongvang = ItemService.gI().createNewItem((short) 572); // ID Rương Vàng
                                ruongvang.itemOptions.add(new Item.ItemOption(31, 1));
                                InventoryServiceNew.gI().addItemBag(player, ruongvang);
                                InventoryServiceNew.gI().sendItemBags(player);
                                this.npcChat(player, "|4|Bạn đã chế tạo thành công RƯƠNG VÀNG HALLOWEEN!");
                            }
                            break;
                        }
                    }
                }
            }
        }
    };
}
