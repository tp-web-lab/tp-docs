> 

{figure-layout="0:0:blocks;figure.id=empty"}

> Before.
> 
> After.

{figure-layout="1:0:blocks;caption-present=true;figure.id=empty-caption;caption.class=blank"}

> Before.
> 
> > Inner.
> > 
> > Inner caption.
> 
> {figure-layout="1:1:blocks;caption-present=true;unwrap=1;figure.id=inner"}
> 
> Outer caption.

{figure-layout="2:1:blocks;caption-present=true;unwrap=2;figure.id=outer"}

> > 
> 
> {figure-layout="0:0:blocks;caption-present=true;figure.id=inner"}

{figure-layout="1:0:blocks;caption-present=true;figure.id=outer"}

> ![](tp-media-sources){media=video controls="true" children-order="t0,s0,b0,s1,b1" autoplay="false" loop="false" muted="false" sources='[{"src":"/docs/adaptation-assets/waterfall.mp4","type":"video/mp4","id":"movie-source","data-quality":"high"},{"src":"/docs/adaptation-assets/waterfall.mp4","type":"video/webm"}]' tracks='[{"src":"/docs/adaptation-assets/captions.vtt","kind":"captions","default":true,"data-role":"primary","tp-attributes":"%7B%22title%22%3A%22First%5Cnsecond%22%7D"}]'}
> 
> First fallback.
> 
> Last fallback.

{media-container="blocks"}

> ![](tp-media-sources){media=audio children-order="b0,s0,b1,t0" fallback-unwrap="0,1" controls="false" autoplay="false" loop="false" muted="false" sources='[{"src":"/docs/adaptation-assets/melody.wav","type":"audio/wav"}]' tracks='[{"src":"/docs/adaptation-assets/captions.vtt","kind":"captions"}]'}
> 
> Before **audio**.
> 
> After *audio*.

{media-container="blocks"}
