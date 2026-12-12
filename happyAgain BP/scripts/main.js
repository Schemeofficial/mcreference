console.warn("hi")

import * as server from "@minecraft/server"
const world = server.world
let knockback = {
    directionX: 0, directionZ: 0, horizontalStrength: 1, verticalStrength: 1
}

world.afterEvents.itemUse.subscribe(e => {
    if (e.itemStack.typeId == "minecraft:feather"){
        e.source.applyKnockback(knockback.directionX, knockback.verticalStrength, knockback.directionZ, knockback.horizontalStrength)
    }
})

const MAX_COUNT = 5; // 最大輸出數值
let useCount = 0; // 使用次數計數器

world.afterEvents.itemUse.subscribe(event => {

  const player = event.source; // 取得玩家
  const item = event.itemStack.typeId; // 取得玩家使用的物品
  if (item == "minecraft:wooden_button") {
      // 確保玩家騎乘目標為自訂殭屍
      useCount = (useCount % MAX_COUNT) + 1; // 輸出值循環計算 (1~5)
       // 輸出數值
      switch(useCount)
      {
        case 1:
          player.runCommandAsync("camera @s set minecraft:free ease 1 in_out_quart pos ~ ~0.5 ~ facing ~ ~1 ~1")
          return
        case 2:
          player.runCommandAsync("camera @s set minecraft:free ease 1 in_out_quart pos ~ ~0.9 ~0 rot 90 180")
          return
        case 3:
          player.runCommandAsync("camera @s set minecraft:free ease 1 in_out_quart pos ~.7 ~0.9 ~1 rot 20 130")
          return
        case 4:
          player.runCommandAsync("camera @s set minecraft:free ease 1 in_out_quart pos ~.5 ~1.2 ~-.5 rot 40 40")
          return
        case 5:
          player.runCommandAsync("camera @s set minecraft:free ease 1 in_out_quart pos ~ ~.8 ~2 rot 20 180")
          return
      }
  }
});