# The 1 ETH “Advanced Blur” challenge

@HalesFall put 1 ETH in a wallet and [posted a screenshot of the private key](https://x.com/HalesFall/status/2137580000802902490) with the first 45 characters visible and the last 19 blurred out. According to the post, “Advanced Blur” on its default settings warped the pixels and added noise to the image before blurring it. At the bottom of the post they included the font and font size, Menlo Bold, 22 pt.

Of the 19 characters, I think the two I found most interesting were the 1st and 11th. If I gave you the other 17, told you exactly how the text was blurred, and even gave you the image before it was compressed, you’d still have 9 equally good guesses as to what those two characters were.

I’m not really sure I can say I unblurred the image. I know what all 19 characters are, but I still can’t read any of them. I checked if the tops or bottoms of any of the letters stuck out past the blur, but that wasn't the case. My thought was that if I could recreate the text and figure out how it was blurred, I could blur my guesses and compare them to the image in the post.

I had the first 45 characters of the private key to compare my text to. Every 3 characters took up 77 pixels, and once I had the scale and positioning right, I was able to match all 45 using Apple’s Core Text. Interestingly, there wasn’t a single `7`, `a`, or `f` in the first 45 characters, so I didn’t have anything to compare those to.

With 16 possible characters (0 through 9 and a through f) and 19 places to put them, there are roughly 75.56 sextillion possible combinations. I initially tried approximating the blur. After 90 runs my two best guesses differed in 18 of the 19 places. I’d left out some of the pixels to check my work, and on those pixels the two guesses were off by 1.37 and 1.47 gray levels (on a scale of 0 to 255). I had a pretty good idea of how similar the images were, but that didn’t really tell me how close I was to getting the private key.

I tried the program on 200 strings of 19 characters each that I’d blurred myself. With the exact blur settings I got 175 of the 200 right. When I was slightly off on the settings, I got 1 right. I also made 12 images and went through the whole process of figuring out how the text was blurred and what it said. Of the 228 individual characters I got 118 right, but I only got 2 of the 12 strings right.

## The hexagons

A singular value decomposition of the brightness values in the blurred image showed that just two patterns accounted for almost all of the variation in brightness from top to bottom. That seemed a bit odd to me considering how different the tops and bottoms of some of the letters and numbers are. The text had actually been pixelated into two rows of hexagons, the bottom row shifted half a hexagon to the right. I was able to recreate the effect using Apple’s `CIHexagonalPixellate` followed by `CIGaussianBlur`. As far as I could tell, there wasn’t any random noise being added to the image.

What I found interesting about the pixelation was how little of the image Apple actually used. The color of each hexagon was whatever color happened to be at the center of it, so at most 4 pixels determined the color of the entire hexagon. In one of my tests, I changed all 339,504 pixels outside of the areas being sampled and got the exact same image. Changing one of the pixels that was sampled affected 21,096 pixels in the blurred image. I got the same results on the CPU and GPU.

Menlo is a monospaced font, so regardless of whether I typed a `1` or an `8`, it took up 25⅔ pixels. The centers of the hexagons were 19 pixels apart, so if I typed `88`, the filter would sample different parts of the first 8 than it would the second. That’s why it matters which 17 of the 19 characters I give you. In most places it was possible to tell all 16 characters apart.

Of the 62 hexagons that affected the 15,360 pixels I was comparing, 51 got their color from the 19 characters I was trying to figure out. The other 11 got theirs from the last 3 visible characters or the background. The blur extended far enough past each character that changing one affected how well the ones around it fit. I ended up with a system of equations relating the brightness of the 62 hexagons to that of the 15,360 pixels. The final branch-and-bound search visited 900 nodes going from left to right and 705 going from right to left. Both times I got the same best fit and the same 158 groups of answers close to it.

I went back and blurred my first two guesses using the actual filters. Neither was right, and their root mean square errors were 32.51 and 22.13. I was now getting errors between 0.443 and 0.446.

I think I was more impressed by how closely I was able to recreate the image than I was by getting the private key. Although, it didn't get close to rush of actually seeing the balance. I tried getting rid of the text altogether and letting each of the 62 hexagons be whatever shade of gray would get me closest to the image in the post. I could barely improve on what I’d gotten typing out a bunch of letters and numbers in Menlo Bold.

## What I got right

I tested the program on 136 randomly generated strings of 19 characters each. Of the 2,584 characters, the right one was either my first choice or tied for first 2,467 times. If you count a tie for first as getting the character right, I got 95.47% of them right. If I just went with whichever character happened to be listed first when there was a tie, I got 11 of the 136 strings right (8.1%).

For the 1st and 11th characters in the screenshot, I had 3 possibilities each. I tried all 9 combinations and compared the red, green, and blue values of all 15,360 pixels. There wasn’t a single difference, and this was before I’d even compressed the images. The parts of the letters and numbers that would’ve allowed me to differentiate between them were never sampled. I think it’s a bit generous to give the program credit for getting both of those characters right when I still had all 9 combinations to check.

For the 17th character I was between two options. The top and bottom edges of the blur blended in with the background, so I’d initially left them out. When I included them, all 35 variations of the model I tried favored the same character. On a separate set of 720 images I made to test some of the characters I was having trouble with, I got the 17th right 713 times.

I had trouble deciding what to do about the 13th character. As with the 1st and 11th, I had 3 possibilities, but in this case there was a slight difference between the images. My first choice had an error of 0.4457, my second had an error of 0.4462, and my third had an error of 0.4466. I didn’t really trust a difference of 0.0005 given that the image was a JPEG. Of the 35 variations I tried, 22 favored my first choice and 13 favored my second. I tried 31 slightly different font scales as well, and the only character that changed was the 13th.

I ended up keeping all 3, so I had 3 sets of 9 private keys to check. I was fairly confident in 16 of the 19 characters, but if I’d gotten any one of those 16 wrong, I would’ve had a list of 27 wrong private keys.

The first 9 were all wrong. My second choice for the 13th character ended up being right. When I saw `true` on the 11th private key, I could feel my heart beating through my chest, and it was continued beating that hard when I entered the private key into my wallet and saw the balance of 1 ETH.

In the original post, @HalesFall mentioned that intelligence agencies black out information because you can’t recover pixels that are no longer there. I think the 1st and 11th characters are actually pretty good examples of that. I know what both of them are because I know which private key worked. As far as the image is concerned, I still have 9 equally good guesses.

Anyways, I think I’ll stick with [honeycake](https://honeycakefiles.com/).