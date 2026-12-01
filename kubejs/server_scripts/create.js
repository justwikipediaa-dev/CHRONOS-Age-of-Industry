ServerEvents.recipes(event => {
event.remove({id:"create:crafting/materials/zinc_nugget_from_decompacting"})

event.shapeless(
    Item.of('create:zinc_nugget', 9),
    [
        '#forge:ingots/zinc',
        '#gtceu:tools/crafting_saws'
    ]
).damageIngredient(
    { item: '#gtceu:tools/crafting_saws' },
    2
)

event.remove({id:"create:crafting/kinetics/shaft"})

event.shaped(
  Item.of('create:shaft', 4), 
  [
    '   ',
    'BA ', 
    ' A '
  ],
  {
    A: 'create:andesite_alloy',
    B: '#gtceu:tools/crafting_hammers'
  }
).damageIngredient(
    { item: '#gtceu:tools/crafting_hammers' },
    2
)

})