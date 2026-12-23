// Circles & Cogs - levitite as an item
// A levitite block breaks into nothing, and no other recipe gives one as an item, so the skyforged frame could never be made.
ServerEvents.recipes(event => {
  event.custom({
    type: 'create:compacting',
    heat_requirement: 'heated',
    ingredients: [{ type: 'neoforge:single', fluid: 'aeronautics:levitite_blend', amount: 1000 }],
    results: [{ id: 'aeronautics:levitite', count: 1 }]
  }).id('circles_cogs:levitite_compacting')
})
