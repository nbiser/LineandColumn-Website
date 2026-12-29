/* THE GALLERY LIST. To add a picture:
   1. Put the picture file in the gallery/ folder.
   2. Copy one { ... }, entry below, paste it where you want it, and change its lines.
   file:    where the picture is
   small:   a smaller copy for the grid, about 800 pixels wide. You can leave this line out.
   alt:     what the picture shows, for people who cannot see it
   caption: the words under the picture
   Keep the comma after every }. Use \' for an apostrophe inside the quotes. */
var GALLERY = [
  {
    file: 'gallery/ship-explodes.jpg',
    small: 'gallery/small/ship-explodes.jpg',
    alt: 'A huge explosion at sea seen from above. Burning wreckage flies out from the French flagship while British and French ships sail close by.',
    caption: 'The French flagship Océan blows up in the middle of a fleet action.'
  },
  {
    file: 'gallery/ship-explodes-debris.jpg',
    small: 'gallery/small/ship-explodes-debris.jpg',
    alt: 'A fireball where a British ship has blown up, with flaming debris landing around HMS Bulwark and other ships.',
    caption: 'Burning wreckage rains down after HMS Bellerophon\'s magazine goes up.'
  },
  {
    file: 'gallery/fleet-action.jpg',
    small: 'gallery/small/fleet-action.jpg',
    alt: 'British and French ships of the line, seen from above, exchange fire off a wooded island.',
    caption: 'Two fleets trade broadsides off a wooded island.'
  },
  {
    file: 'gallery/fort-kervran-from-the-sea.jpg',
    small: 'gallery/small/fort-kervran-from-the-sea.jpg',
    alt: 'British warships fire on a stone fort on a small island and on a shore battery. A French ship is on fire.',
    caption: 'A British squadron takes on Fort Kervran and its shore batteries.'
  },
  {
    file: 'gallery/fort-magazine-explodes.jpg',
    small: 'gallery/small/fort-magazine-explodes.jpg',
    alt: 'An explosion lights the inside of a star fort while French infantry and cavalry fight the defenders on the parade ground.',
    caption: 'The powder magazine goes up inside a star fort as the French storm the parade ground.'
  },
  {
    file: 'gallery/star-fort-siege.jpg',
    small: 'gallery/small/star-fort-siege.jpg',
    alt: 'A star fort in open farmland. Zigzag trenches run from a line of batteries to a breach in its walls.',
    caption: 'A siege from above: trenches, batteries, and a breach in the bastion.'
  },
  {
    file: 'gallery/vienna-arsenal-explodes.jpg',
    small: 'gallery/small/vienna-arsenal-explodes.jpg',
    alt: 'Four buildings of a walled arsenal explode at once in Vienna, with French and Austrian troops around them.',
    caption: 'The magazines of the Imperial arsenal blow up in Vienna.'
  },
  {
    file: 'gallery/vienna.jpg',
    small: 'gallery/small/vienna.jpg',
    alt: 'Vienna from above: an old city inside a ring of open green ground, with fighting in the squares and suburbs.',
    caption: 'The battle for Vienna, with the old city ringed by its green glacis.'
  },
  {
    file: 'gallery/paris.jpg',
    small: 'gallery/small/paris.jpg',
    alt: 'Paris from above, with the Seine and its bridges across the middle and fighting around the Panthéon in the south.',
    caption: 'The Coalition attacks Paris from the south, with the Seine at the defenders\' backs.'
  },
  {
    file: 'gallery/paris-pantheon.jpg',
    small: 'gallery/small/paris-pantheon.jpg',
    alt: 'Lines of French, British and Prussian infantry fight in the square in front of the domed Panthéon.',
    caption: 'Fighting for the Place du Panthéon.'
  },
  {
    file: 'gallery/moscow-in-the-snow.jpg',
    small: 'gallery/small/moscow-in-the-snow.jpg',
    alt: 'Moscow from above in snow. Dark tracks lead over the river bridges and into the fighting in the southern streets.',
    caption: 'Moscow in the snow. Every column leaves its tracks.'
  },
  {
    file: 'gallery/moscow-serpukhov-square.jpg',
    small: 'gallery/small/moscow-serpukhov-square.jpg',
    alt: 'Close view of French troops pushing into a snowy Moscow square held by Russian infantry in green.',
    caption: 'The French break into the streets round Serpukhov Square.'
  },
  {
    file: 'gallery/lisbon.jpg',
    small: 'gallery/small/lisbon.jpg',
    alt: 'Lisbon from above, with regular street blocks, a large square on the waterfront and ships at the quays.',
    caption: 'Lisbon, defended street by street down to the harbour.'
  },
  {
    file: 'gallery/corsair-port.jpg',
    small: 'gallery/small/corsair-port.jpg',
    alt: 'A North African port from above, with a mosque, a bazaar and a citadel among flat-roofed houses, and a walled harbour behind.',
    caption: 'A walled desert port, with its bazaar, mosque and harbour.'
  },
  {
    file: 'gallery/corsair-port-mosque-square.jpg',
    small: 'gallery/small/corsair-port-mosque-square.jpg',
    alt: 'French and British lines fight in a sandy square beside a mosque with a turquoise dome.',
    caption: 'Lines form up in Mosque Square.'
  },
  {
    file: 'gallery/tactical-map.jpg',
    small: 'gallery/small/tactical-map.jpg',
    alt: 'A very large battlefield from above, with a round town in the middle, villages, a castle, an abbey, rivers and an army camp at each end.',
    caption: 'The Tactical Map: a town, villages, rivers and two camps on one huge field.'
  },
  {
    file: 'gallery/tactical-map-village.jpg',
    small: 'gallery/small/tactical-map-village.jpg',
    alt: 'Two French infantry squares stand at a village crossroads as British infantry and cavalry attack.',
    caption: 'Squares hold the village of Nesselbach on the Tactical Map.'
  },
  {
    file: 'gallery/beach-landing.jpg',
    small: 'gallery/small/beach-landing.jpg',
    alt: 'Warships lie off a sandy beach while boats row towards the shore and infantry fight across the fields inland.',
    caption: 'Troops row ashore under the guns of their own fleet.'
  },
  {
    file: 'gallery/map-builder-river.jpg',
    small: 'gallery/small/map-builder-river.jpg',
    alt: 'The map builder screen, with two armies placed either side of a river that has two bridges and a ford.',
    caption: 'The map builder, with a river crossing ready to fight on.'
  },
  {
    file: 'gallery/map-builder-naval.jpg',
    small: 'gallery/small/map-builder-naval.jpg',
    alt: 'The map builder screen, with two fleets placed either side of four islands and a shoal.',
    caption: 'Naval maps can be drawn in the map builder too.'
  },
  {
    file: 'gallery/campaign-map.jpg',
    small: 'gallery/small/campaign-map.jpg',
    alt: 'The campaign screen: a map of Europe dated 1 June 1812, covered in the flags of armies and fleets.',
    caption: 'The campaign: all of Europe on the first of June, 1812.'
  },
  {
    file: 'gallery/campaign-map-close.jpg',
    small: 'gallery/small/campaign-map-close.jpg',
    alt: 'The campaign map zoomed in on central Europe, with the French Empire in blue and the Austrian Empire in pale grey.',
    caption: 'Central Europe on the campaign map.'
  },
  {
    file: 'gallery/crows-on-the-ridge.jpg',
    small: 'gallery/small/crows-on-the-ridge.jpg',
    alt: 'Crows circle over a ridge on the left, while British Foot Guards fire a volley into a wood and French infantry attack a British square with the bayonet below.',
    caption: 'Crows wheel over the ridge while the fight goes on around it.'
  },
  {
    file: 'video/field-wide.jpg',
    alt: 'Top-down view of a battle over green fields. British and Dutch infantry hold a château and a farmhouse in square while French lines fire on them from below.',
    caption: 'The château and the farmhouse, both held in square, with French lines closing in.'
  },
  {
    file: 'video/desert-wide.jpg',
    alt: 'Top-down view of a desert battle beside two pyramids. Red and blue infantry lines trade musket fire in blowing sand.',
    caption: 'Lines trade volleys beside the pyramids as the sand blows across the field.'
  },
  {
    file: 'video/snow-wide.jpg',
    alt: 'Top-down view of a battle in snow. Columns have trodden dark tracks across the field, and cavalry and infantry are locked in a fight near a lone farm.',
    caption: 'Snow keeps the record: every column\'s tracks, and everyone who fell.'
  },
  {
    file: 'video/field-phone.jpg',
    alt: 'French infantry in line and column attack a walled farmhouse beside a road. Further up, cavalry reach a French square.',
    caption: 'French infantry go in at the farmhouse. Up the road, cavalry find a square waiting.'
  },
  {
    file: 'video/desert-phone.jpg',
    alt: 'A British line and a French line face each other at close range in the desert, with a French column behind and the corner of a pyramid below.',
    caption: 'Two lines at close range, and a column waiting its turn.'
  },
  {
    file: 'video/snow-phone.jpg',
    alt: 'Green-coated French cavalry ride across trampled snow between infantry lines, past the fallen of earlier attacks.',
    caption: 'Cavalry cross ground that has already been fought over.'
  }
];
